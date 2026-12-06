import { useEffect, useState } from 'react';
import {
  X,
  CheckSquare,
  Square,
  ExternalLink,
  Phone,
  MapPin,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type { LanguageMode, WelfareScheme } from '../data/schemes';
import { getLocalizedScheme } from '../data/schemesLocalized';
import type { CitizenProfile } from '../data/uiCopy';
import { UI_COPY } from '../data/uiCopy';
import { AudioReadButton } from './AudioReadButton';

interface SchemeDetailDrawerProps {
  scheme: WelfareScheme | null;
  onClose: () => void;
  languageMode: LanguageMode;
  profile: CitizenProfile;
}

export function SchemeDetailDrawer({
  scheme,
  onClose,
  languageMode,
  profile,
}: SchemeDetailDrawerProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [asking, setAsking] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);

  useEffect(() => {
    setCheckedDocs({});
    setQuestion('');
    setAnswer(null);
    setAskError(null);
  }, [scheme?.id, languageMode]);

  useEffect(() => {
    if (!scheme) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [scheme, onClose]);

  if (!scheme) return null;

  const copy = UI_COPY[languageMode];
  const loc = getLocalizedScheme(scheme, languageMode);
  const readyCount = loc.documents.filter((_, idx) => checkedDocs[idx]).length;

  const fullNarration = `${loc.name}. ${loc.benefitHeadline}. ${loc.summary}`;

  const starterQuestions =
    languageMode === 'te'
      ? [
          'స్మార్ట్‌ఫోన్ లేదా ఇంటర్నెట్ లేకుండా నేను దరఖాస్తు చేయవచ్చా?',
          'నా దగ్గర ఏదైనా పత్రం లేకపోతే ఏమి చేయాలి?',
          'మధ్యవర్తుల రుసుము లేదా బ్యాంకు గ్యారెంటీ అవసరమా?',
        ]
      : languageMode === 'hi'
        ? [
            'क्या मैं बिना स्मार्टफोन या इंटरनेट के आवेदन कर सकता हूँ?',
            'अगर मेरे पास कोई कागज कम हो तो क्या करें?',
            'पैसा या लाभ मिलने में कितने दिन लगते हैं?',
          ]
        : [
            'Can I apply offline without a smartphone or internet?',
            'What should I do if one of my documents is missing?',
            'Are there any middleman fees or bank guarantees needed?',
          ];

  const handleAsk = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setAsking(true);
    setAskError(null);
    try {
      const res = await fetch('/api/schemes/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          question: trimmed,
          schemeId: scheme.id,
          profileContext: profile,
          languageMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || copy.errorTitle);
      }
      setAnswer(data.answer);
    } catch (err: unknown) {
      setAskError(err instanceof Error ? err.message : copy.errorTitle);
    } finally {
      setAsking(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-scheme-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-slate-200 flex flex-col">
        {/* Sticky Drawer Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500 truncate">{loc.ministry}</p>
            <h2
              id="drawer-scheme-title"
              className="text-lg font-bold text-slate-900 truncate"
            >
              {loc.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.backBtn}
            className="p-2.5 min-w-[44px] min-h-[44px] rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-8 flex-1">
          {/* Benefit & Summary */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xl font-bold text-blue-800 tabular-nums">{loc.benefitHeadline}</p>
              <AudioReadButton text={fullNarration} languageMode={languageMode} />
            </div>

            <p className="text-base text-slate-700 leading-relaxed">{loc.summary}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
              <span>
                {copy.drawerAgeLabel}: {loc.ageRange}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {copy.drawerProcessingLabel}: {loc.estimatedTime}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-slate-700">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {copy.drawerHelplineLabel}: {scheme.helpline}
              </span>
            </div>
          </div>

          {/* Eligibility Rules */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-3">
              {copy.drawerEligibilityTitle}
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              {loc.eligibilityRules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs text-slate-400 mt-0.5 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">{loc.incomeLimitNote}</p>
          </div>

          {/* Interactive Document Readiness Checklist */}
          <div className="pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 className="text-base font-bold text-slate-900">{copy.drawerDocsTitle}</h3>
              <span className="text-xs font-semibold text-slate-700 tabular-nums shrink-0">
                {readyCount} / {loc.documents.length} {copy.drawerDocsReadySuffix}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">{copy.drawerDocsTapHint}</p>

            <div className="space-y-2.5">
              {loc.documents.map((doc, idx) => {
                const isChecked = !!checkedDocs[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className={`w-full p-3.5 rounded-lg border text-left transition-colors flex items-start gap-3 ${
                      isChecked
                        ? 'border-emerald-300 bg-emerald-50/60'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare
                        className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="w-5 h-5 text-slate-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {doc.name}
                        {!doc.required && (
                          <span className="ml-2 text-xs font-normal text-slate-500">
                            {copy.drawerOptionalTag}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          {copy.drawerWhereToGet}: {doc.whereToGet}
                        </span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Application Assistance */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4">{copy.drawerStepsTitle}</h3>
            <div className="space-y-4">
              {loc.applicationSteps.map((st) => (
                <div
                  key={st.step}
                  className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 space-y-2"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-blue-700 tabular-nums">
                      0{st.step}.
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{st.title}</h4>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{st.detail}</p>
                  <p className="text-xs text-slate-600 pt-1">
                    <strong className="font-semibold text-slate-800">
                      {copy.drawerOfflinePrefix}{' '}
                    </strong>
                    {st.offlineOption}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={scheme.officialPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                <span>{copy.drawerGoPortal}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-slate-500 font-mono">{scheme.officialPortal}</span>
            </div>
          </div>

          {/* Embedded AI Plain-Language Q&A */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-1.5">{copy.askTitle}</h3>
            <p className="text-xs text-slate-600 mb-3">{copy.drawerQaSub}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {starterQuestions.map((sq) => (
                <button
                  key={sq}
                  type="button"
                  onClick={() => void handleAsk(sq)}
                  disabled={asking}
                  className="px-3 py-2 min-h-[40px] rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 text-left disabled:opacity-60"
                >
                  {sq}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAsk(question);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={copy.askPlaceholder}
                aria-label={copy.askPlaceholder}
                className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={asking || !question.trim()}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {asking ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copy.askSendBtn}</span>
              </button>
            </form>

            {askError && (
              <div className="mt-3 p-3 rounded-lg border border-red-200 bg-red-50 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{askError}</span>
              </div>
            )}

            {answer && (
              <div className="mt-4 p-4 rounded-lg border border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-blue-800">{copy.guidanceBadge}</span>
                  <AudioReadButton text={answer} languageMode={languageMode} />
                </div>
                <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line">
                  {answer}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
