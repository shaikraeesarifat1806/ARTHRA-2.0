import { useEffect, useState } from 'react';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import type { LanguageMode } from '../data/schemes';
import { UI_COPY, type CitizenProfile } from '../data/uiCopy';
import { AudioReadButton } from './AudioReadButton';

interface CitizenHelperSectionProps {
  languageMode: LanguageMode;
  profile: CitizenProfile;
}

export function CitizenHelperSection({ languageMode, profile }: CitizenHelperSectionProps) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const copy = UI_COPY[languageMode];

  // Clear previous language Q&A when switching site language so page stays single-language
  useEffect(() => {
    setQuestion('');
    setAnswer(null);
    setErrorMsg(null);
  }, [languageMode]);

  const quickQuestions =
    languageMode === 'te'
      ? [
          'భూమి లేదా బంగారం పూచీకత్తు లేకుండా గ్రామంలో చిన్న వ్యాపారం కోసం ఏ రుణం లభిస్తుంది?',
          'నా దగ్గర స్మార్ట్‌ఫోన్ లేదా ప్రింటర్ లేకపోతే, నేను ఎక్కడ ప్రత్యక్షంగా దరఖాస్తు చేయాలి?',
          'ప్రభుత్వ డబ్బులు రావడానికి ఆధార్‌ను బ్యాంకు ఖాతాతో (DBT/NPCI) ఎలా లింక్ చేయాలి?',
          'దళారుల మోసాల నుండి తప్పించుకుని అసలైన ప్రభుత్వ పోర్టల్‌ను ఎలా గుర్తించాలి?',
        ]
      : languageMode === 'hi'
        ? [
            'बिना जमीन या गारंटी के गांव में छोटा व्यापार शुरू करने के लिए कौन सा लोन मिलता है?',
            'अगर मेरे पास स्मार्टफोन नहीं है, तो मैं योजना का फॉर्म कहां भरवाऊं?',
            'आधार को बैंक खाते से (DBT/NPCI) कैसे लिंक करवाएं?',
            'क्या मुझे जन सेवा केंद्र (CSC) के बाहर किसी एजेंट को पैसे देने होंगे?',
          ]
        : languageMode === 'simple'
          ? [
              'Which loan needs no land or gold security?',
              'I have no smartphone. Where can I apply near home?',
              'How do I link my Aadhaar to my bank account?',
              'How do I stay safe from fake agents asking for money?',
            ]
          : [
              'Which loan scheme works without pledging land or gold as collateral?',
              'I do not have a smartphone or printer. Where can I apply in person?',
              'How do I check if my bank account is Aadhaar-seeded for DBT money?',
              'How do I avoid middlemen and verify an official government portal?',
            ];

  const submitQuestion = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setQuestion(trimmed);
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/schemes/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          question: trimmed,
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
      setErrorMsg(err instanceof Error ? err.message : copy.errorTitle);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ask-helper"
      aria-labelledby="helper-heading"
      className="py-16 md:py-20 border-t border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-semibold text-blue-700">{copy.askSectionTag}</p>
            <h2
              id="helper-heading"
              className="text-3xl font-bold tracking-tight text-slate-900"
            >
              {copy.askTitle}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">{copy.askSub}</p>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 md:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-2.5">
                {copy.commonQuestionsLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {quickQuestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => void submitQuestion(q)}
                    className="p-3 min-h-[44px] rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 text-left transition-colors disabled:opacity-60"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submitQuestion(question);
              }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="citizen-helper-input" className="sr-only">
                {copy.askPlaceholder}
              </label>
              <input
                id="citizen-helper-input"
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={copy.askPlaceholder}
                className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copy.askSendBtn}</span>
              </button>
            </form>

            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-lg border border-red-200 bg-red-50 text-sm text-red-800 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {answer && (
              <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-blue-800">{copy.guidanceBadge}</p>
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
    </section>
  );
}
