import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { WELFARE_SCHEMES } from './src/data/schemes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildCompactCatalogLines(): string {
  return WELFARE_SCHEMES.map(
    (s) =>
      `- ${s.id}: ${s.name} [${s.sector}] | For: ${s.targetGroups.join(', ')} | Rules: ${s.eligibilityRules.join(' ')} | Income: ${s.incomeLimitNote} | Docs: ${s.documents
        .slice(0, 3)
        .map((d) => d.name)
        .join(', ')}`
  ).join('\n');
}

function formatReadableAiError(error: unknown): { status: number; message: string } {
  const err = error as { status?: number; message?: string; name?: string };
  const status = err.status && err.status >= 400 && err.status < 600 ? err.status : 500;
  const raw = err.message || '';

  if (err.name === 'AbortError' || err.name === 'TimeoutError') {
    return {
      status: 504,
      message: 'The scheme matching request took too long. Please tap try again.',
    };
  }
  if (status === 503 || raw.includes('UNAVAILABLE') || raw.includes('high demand')) {
    return {
      status: 503,
      message: 'The AI service is experiencing temporary high demand. Please try again in a few seconds.',
    };
  }
  if (status === 429 || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'AI rate limit reached. Please wait a moment or verify your API key in Settings > Secrets.',
    };
  }
  if (status === 400 || status === 403 || raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED')) {
    return {
      status,
      message: 'Please check your Gemini API key in Settings > Secrets.',
    };
  }
  return {
    status,
    message: raw || 'Unable to reach the AI service right now. Please try again.',
  };
}

async function generateWithFastFallback(
  ai: GoogleGenAI,
  buildParams: (model: string, level: ThinkingLevel) => Parameters<GoogleGenAI['models']['generateContent']>[0]
) {
  try {
    return await ai.models.generateContent(buildParams('gemini-3.1-flash-lite', ThinkingLevel.MINIMAL));
  } catch (primaryErr: unknown) {
    const err = primaryErr as { status?: number; name?: string; message?: string };
    const isTransient =
      err.status === 503 ||
      err.name === 'AbortError' ||
      err.name === 'TimeoutError' ||
      (err.message || '').includes('UNAVAILABLE');
    if (!isTransient) {
      throw primaryErr;
    }
    return await ai.models.generateContent(buildParams('gemini-4-hydrogen', ThinkingLevel.LOW));
  }
}

interface ProfileInput {
  occupation?: string;
  state?: string;
  areaType?: string;
  incomeBracket?: string;
  ageBracket?: string;
  socialCategory?: string;
  primaryNeed?: string;
  customDescription?: string;
  languageMode?: 'en' | 'simple' | 'hi' | 'te';
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/schemes/recommend', async (req, res) => {
    try {
      const profile: ProfileInput = req.body ?? {};
      if (!profile.occupation && !profile.customDescription) {
        res.status(400).json({
          error: 'Please choose your occupation or describe what support you need.',
        });
        return;
      }

      const ai = getAiClient();
      const lang = profile.languageMode || 'en';
      const languageInstruction =
        lang === 'te'
          ? 'Write greetingSummary, whyYouMatch, nextBestAction, priorityDocuments, and clarifyingTips 100% in natural everyday Telugu (తెలుగు script only). Keep matchStatus strictly one of: "Eligible", "Likely Eligible", or "Check Criteria".'
          : lang === 'hi'
            ? 'Write greetingSummary, whyYouMatch, nextBestAction, priorityDocuments, and clarifyingTips 100% in natural everyday Hindi (Devanagari script only). Keep matchStatus strictly one of: "Eligible", "Likely Eligible", or "Check Criteria".'
            : lang === 'simple'
              ? 'Write in Easy-Read English: very short sentences, grade-4 reading level, zero bureaucratic jargon.'
              : 'Write in warm, plain, accessible English avoiding bureaucratic jargon.';

      const validIds = WELFARE_SCHEMES.map((s) => s.id);
      const catalogLines = buildCompactCatalogLines();

      const prompt = `Match this Indian citizen to 3–4 best welfare schemes from the catalog below.

Profile: Role=${profile.occupation || 'Any'}, State=${profile.state || 'All India'}, Area=${profile.areaType || 'Rural'}, Income=${profile.incomeBracket || 'Low'}, Age=${profile.ageBracket || 'Adult'}, Category=${profile.socialCategory || 'General/EWS'}, Need=${profile.primaryNeed || 'Any'}, Note=${profile.customDescription || 'None'}

Catalog (use exact IDs only: ${validIds.join(', ')}):
${catalogLines}

Rules:
- Pick 3 to 4 best matching scheme IDs.
- Be concise: 1–2 sentences for greetingSummary, whyYouMatch, and nextBestAction (include offline CSC/Bank option).
- List top 3 priorityDocuments per scheme and 2 short clarifyingTips.
- ${languageInstruction}`;

      const response = await generateWithFastFallback(ai, (model, thinkingLevel) => ({
        model,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel },
          abortSignal: AbortSignal.timeout(12000),
          systemInstruction:
            'Return strict JSON grounded only in the provided scheme IDs. Be concise and accurate.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            required: ['greetingSummary', 'recommendations', 'clarifyingTips'],
            properties: {
              greetingSummary: { type: Type.STRING },
              recommendations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  required: [
                    'schemeId',
                    'matchStatus',
                    'whyYouMatch',
                    'nextBestAction',
                    'priorityDocuments',
                  ],
                  properties: {
                    schemeId: { type: Type.STRING },
                    matchStatus: { type: Type.STRING },
                    whyYouMatch: { type: Type.STRING },
                    nextBestAction: { type: Type.STRING },
                    priorityDocuments: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                },
              },
              clarifyingTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
          },
        },
      }));

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);

      const filteredRecommendations = Array.isArray(parsed.recommendations)
        ? parsed.recommendations
            .filter((r: { schemeId?: string }) => r && validIds.includes(String(r.schemeId)))
            .map(
              (r: {
                schemeId?: string;
                matchStatus?: string;
                whyYouMatch?: string;
                nextBestAction?: string;
                priorityDocuments?: unknown[];
              }) => {
                const scheme = WELFARE_SCHEMES.find((s) => s.id === String(r.schemeId));
                return {
                  schemeId: String(r.schemeId),
                  matchStatus:
                    typeof r.matchStatus === 'string' && r.matchStatus.trim()
                      ? r.matchStatus.trim()
                      : 'Likely Eligible',
                  whyYouMatch:
                    typeof r.whyYouMatch === 'string' && r.whyYouMatch.trim()
                      ? r.whyYouMatch.trim()
                      : scheme?.plainSummary || '',
                  nextBestAction:
                    typeof r.nextBestAction === 'string' && r.nextBestAction.trim()
                      ? r.nextBestAction.trim()
                      : scheme?.applicationSteps[0]?.offlineOption || '',
                  priorityDocuments: Array.isArray(r.priorityDocuments)
                    ? r.priorityDocuments.filter(
                        (d): d is string => typeof d === 'string' && d.trim().length > 0
                      )
                    : scheme?.documents.slice(0, 3).map((d) => d.name) || [],
                };
              }
            )
        : [];

      res.json({
        greetingSummary:
          typeof parsed.greetingSummary === 'string' ? parsed.greetingSummary : '',
        recommendations: filteredRecommendations,
        clarifyingTips: Array.isArray(parsed.clarifyingTips)
          ? parsed.clarifyingTips.filter(
              (t: unknown): t is string => typeof t === 'string' && t.trim().length > 0
            )
          : [],
      });
    } catch (error: unknown) {
      console.error('Error in /api/schemes/recommend:', error);
      const formatted = formatReadableAiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/schemes/assist', async (req, res) => {
    try {
      const { question, schemeId, profileContext, languageMode } = req.body ?? {};
      if (!question || typeof question !== 'string' || !question.trim()) {
        res.status(400).json({ error: 'Please type a question to ask the assistant.' });
        return;
      }

      const ai = getAiClient();
      const matchedScheme = schemeId
        ? WELFARE_SCHEMES.find((s) => s.id === schemeId)
        : undefined;

      const lang = languageMode || 'en';
      const languageInstruction =
        lang === 'te'
          ? 'Answer 100% in simple, respectful everyday Telugu (తెలుగు script only) without mixing English sentences.'
          : lang === 'hi'
            ? 'Answer 100% in simple, respectful everyday Hindi (Devanagari script only) without mixing English sentences.'
            : lang === 'simple'
              ? 'Answer in Easy-Read English: very short sentences, simple words, numbered steps.'
              : 'Answer in plain, friendly, accessible English.';

      const schemeContext = matchedScheme
        ? `Focused Scheme: ${matchedScheme.name} (${matchedScheme.benefitHeadline}). Rules: ${matchedScheme.eligibilityRules.join(' ')} Portal: ${matchedScheme.officialPortal}, Helpline: ${matchedScheme.helpline}`
        : `Schemes:\n${buildCompactCatalogLines()}`;

      const prompt = `You are ARTHRA 2.0 Citizen Guide. Give a clear, direct, step-by-step answer (under 140 words) including an offline option (CSC, Gram Panchayat, or Bank Branch) and official free portals.

${schemeContext}
Citizen Context: ${profileContext ? JSON.stringify(profileContext) : 'General citizen'}
Question: "${question.trim()}"
${languageInstruction}`;

      const response = await generateWithFastFallback(ai, (model, thinkingLevel) => ({
        model,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel },
          abortSignal: AbortSignal.timeout(12000),
        },
      }));

      res.json({
        answer: (response.text ?? '').trim(),
      });
    } catch (error: unknown) {
      console.error('Error in /api/schemes/assist:', error);
      const formatted = formatReadableAiError(error);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ARTHRA 2.0 server listening on http://localhost:${PORT}`);
  });
}

startServer();
