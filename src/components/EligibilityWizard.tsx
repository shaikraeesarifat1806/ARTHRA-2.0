import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  FileText,
  Landmark,
  RotateCcw,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { WELFARE_SCHEMES, type LanguageMode, type WelfareScheme } from '../data/schemes';
import { getLocalizedScheme } from '../data/schemesLocalized';
import {
  AGE_OPTIONS,
  CATEGORY_OPTIONS,
  INCOME_OPTIONS,
  INDIAN_STATES,
  NEED_OPTIONS,
  OCCUPATION_OPTIONS,
  PRESET_PERSONAS,
  UI_COPY,
  type CitizenProfile,
} from '../data/uiCopy';
import { AudioReadButton } from './AudioReadButton';

export interface AiRecommendationItem {
  schemeId: string;
  matchStatus: 'Eligible' | 'Likely Eligible' | 'Check Criteria' | string;
  whyYouMatch: string;
  nextBestAction: string;
  priorityDocuments: string[];
}

export interface RecommendationResult {
  greetingSummary: string;
  recommendations: AiRecommendationItem[];
  clarifyingTips: string[];
}

interface EligibilityWizardProps {
  profile: CitizenProfile;
  onChangeProfile: (next: CitizenProfile) => void;
  languageMode: LanguageMode;
  onOpenScheme: (scheme: WelfareScheme) => void;
  result: RecommendationResult | null;
  onResult: (res: RecommendationResult | null) => void;
}

export function EligibilityWizard({
  profile,
  onChangeProfile,
  languageMode,
  onOpenScheme,
  result,
  onResult,
}: EligibilityWizardProps) {
  const [step, setStep] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const prevLangRef = useRef<LanguageMode>(languageMode);

  const copy = UI_COPY[languageMode];

  const runAssessment = async (targetProfile: CitizenProfile, targetLang: LanguageMode) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const resp = await fetch('/api/schemes/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          ...targetProfile,
          languageMode: targetLang,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || UI_COPY[targetLang].errorTitle);
      }
      onResult(data as RecommendationResult);
    } catch (err: unknown) {
      const isTimeout = err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
      const message = isTimeout
        ? UI_COPY[targetLang].errorTitle
        : err instanceof Error
          ? err.message
          : UI_COPY[targetLang].errorTitle;
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch active AI results when user switches site language so the whole page stays in one language
  useEffect(() => {
    if (prevLangRef.current !== languageMode) {
      prevLangRef.current = languageMode;
      if (result) {
        void runAssessment(profile, languageMode);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [languageMode]);

  const handlePresetClick = (presetProfile: CitizenProfile) => {
    onChangeProfile(presetProfile);
    setStep(4);
    void runAssessment(presetProfile, languageMode);
  };

  const handleReset = () => {
    onResult(null);
    setErrorMsg(null);
    setStep(1);
  };

  const renderStatusIndicator = (status?: string) => {
    const normalized = (status ?? '').toLowerCase();
    if (normalized === 'eligible') {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.statusEligible}</span>
        </span>
      );
    }
    if (normalized.includes('likely')) {
      return (
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.statusLikely}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{copy.statusCheck}</span>
      </span>
    );
  };

  return (
    <section
      id="eligibility-check"
      aria-labelledby="eligibility-heading"
      className="py-16 md:py-20 border-t border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-8">
          <p className="text-sm font-semibold text-blue-700 mb-2">{copy.wizardSectionTag}</p>
          <h2
            id="eligibility-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-3"
          >
            {copy.wizardTitle}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">{copy.wizardSubtitle}</p>
        </div>

        {/* Sample Persona Quick-Test Bar */}
        <div className="mb-8">
          <p className="text-xs font-medium text-slate-500 mb-2.5">{copy.presetHeading}</p>
          <div className="flex flex-wrap gap-2.5">
            {PRESET_PERSONAS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset.profile)}
                disabled={loading}
                className="px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium text-slate-800 hover:bg-slate-100 hover:border-slate-300 transition-colors text-left disabled:opacity-60"
              >
                {preset.label[languageMode]}
              </button>
            ))}
          </div>
        </div>

        {/* Main Wizard Card */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 md:p-8">
          {/* Step Progress Header */}
          {!result && !loading && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStep(num)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-semibold tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                      step === num
                        ? 'bg-blue-700 text-white'
                        : step > num
                          ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                          : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {copy.stepOf} {num}
                  </button>
                ))}
              </div>
              <span className="text-sm text-slate-500 tabular-nums">
                {copy.stepOf} {step} / 4
              </span>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">{copy.errorTitle}</p>
                  <p className="text-red-800">{errorMsg}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void runAssessment(profile, languageMode)}
                disabled={loading}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-red-700 text-white text-xs font-semibold hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                {copy.submitBtn}
              </button>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="py-14 flex flex-col items-center justify-center text-center">
              <Loader2
                className="w-8 h-8 text-blue-700 animate-spin mb-4"
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-slate-900 mb-1.5">{copy.loadingTitle}</h3>
              <p className="text-sm text-slate-600 max-w-md">{copy.loadingSub}</p>
            </div>
          )}

          {/* Step 1: Occupation */}
          {!loading && !result && step === 1 && (
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-1">{copy.step1Title}</h3>
              <p className="text-sm text-slate-600 mb-5">{copy.step1Sub}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {OCCUPATION_OPTIONS.map((opt) => {
                  const selected = profile.occupation === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onChangeProfile({ ...profile, occupation: opt.value })}
                      className={`p-4 min-h-[56px] rounded-lg border text-left transition-colors flex items-center justify-between gap-3 ${
                        selected
                          ? 'border-blue-700 bg-blue-50 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <span className="text-sm font-medium leading-snug">
                        {opt.label[languageMode]}
                      </span>
                      {selected && (
                        <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Location & Income */}
          {!loading && !result && step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">{copy.step2Title}</h3>
                <p className="text-sm text-slate-600">{copy.step2Sub}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="state-select"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    {copy.stateLabel}
                  </label>
                  <select
                    id="state-select"
                    value={profile.state}
                    onChange={(e) => onChangeProfile({ ...profile, state: e.target.value })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st.value} value={st.value}>
                        {st.label[languageMode]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-medium text-slate-800 mb-2">
                    {copy.areaLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Rural', 'Urban / Peri-Urban'] as const).map((area) => {
                      const active = profile.areaType === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          onClick={() => onChangeProfile({ ...profile, areaType: area })}
                          className={`min-h-[44px] px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${
                            active
                              ? 'border-blue-700 bg-blue-50 text-blue-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {area === 'Rural' ? copy.ruralLabel : copy.urbanLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-2.5">
                  {copy.incomeLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {INCOME_OPTIONS.map((inc) => {
                    const selected = profile.incomeBracket === inc.value;
                    return (
                      <button
                        key={inc.value}
                        type="button"
                        onClick={() => onChangeProfile({ ...profile, incomeBracket: inc.value })}
                        className={`p-3.5 min-h-[48px] rounded-lg border text-sm font-medium text-left transition-colors tabular-nums ${
                          selected
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {inc.label[languageMode]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Age & Category */}
          {!loading && !result && step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">{copy.step3Title}</h3>
                <p className="text-sm text-slate-600">{copy.step3Sub}</p>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-2.5">
                  {copy.ageLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {AGE_OPTIONS.map((age) => {
                    const selected = profile.ageBracket === age.value;
                    return (
                      <button
                        key={age.value}
                        type="button"
                        onClick={() => onChangeProfile({ ...profile, ageBracket: age.value })}
                        className={`p-3.5 min-h-[48px] rounded-lg border text-sm font-medium text-left transition-colors tabular-nums ${
                          selected
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {age.label[languageMode]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-2.5">
                  {copy.categoryLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {CATEGORY_OPTIONS.map((cat) => {
                    const selected = profile.socialCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => onChangeProfile({ ...profile, socialCategory: cat.value })}
                        className={`p-3.5 min-h-[48px] rounded-lg border text-sm font-medium text-left transition-colors ${
                          selected
                            ? 'border-blue-700 bg-blue-50 text-blue-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {cat.label[languageMode]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Goal & Optional Plain-Text Input */}
          {!loading && !result && step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-1">{copy.step4Title}</h3>
                <p className="text-sm text-slate-600">{copy.step4Sub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {NEED_OPTIONS.map((need) => {
                  const selected = profile.primaryNeed === need.value;
                  return (
                    <button
                      key={need.value}
                      type="button"
                      onClick={() => onChangeProfile({ ...profile, primaryNeed: need.value })}
                      className={`p-4 min-h-[52px] rounded-lg border text-left transition-colors flex items-center justify-between gap-3 ${
                        selected
                          ? 'border-blue-700 bg-blue-50 text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-sm font-medium">{need.label[languageMode]}</span>
                      {selected && (
                        <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor="custom-need"
                  className="block text-sm font-medium text-slate-800 mb-2"
                >
                  {copy.customNeedLabel}
                </label>
                <textarea
                  id="custom-need"
                  rows={3}
                  value={profile.customDescription}
                  onChange={(e) =>
                    onChangeProfile({ ...profile, customDescription: e.target.value })
                  }
                  placeholder={copy.customNeedPlaceholder}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>
          )}

          {/* Wizard Navigation Footer */}
          {!loading && !result && (
            <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{copy.backBtn}</span>
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.nextBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void runAssessment(profile, languageMode)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{copy.submitBtn}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* Personalized Results View */}
          {!loading && result && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-emerald-700 mb-1.5">
                    {copy.matchedHeader}
                  </p>
                  <p className="text-lg font-medium text-slate-900 leading-relaxed">
                    {result.greetingSummary}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <AudioReadButton
                    text={`${result.greetingSummary || ''}. ${(result.recommendations ?? [])
                      .map((r) => {
                        const s = WELFARE_SCHEMES.find((item) => item.id === r.schemeId);
                        const locName = s ? getLocalizedScheme(s, languageMode).name : r.schemeId;
                        return `${locName}: ${r.whyYouMatch || ''}. ${r.nextBestAction || ''}`;
                      })
                      .join('. ')}`}
                    languageMode={languageMode}
                  />
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.editAnswersBtn}</span>
                  </button>
                </div>
              </div>

              {(result.recommendations ?? []).length === 0 && (
                <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-700">
                  {copy.noExactMatch}
                </div>
              )}

              {/* Matched Schemes List */}
              <div className="grid grid-cols-1 gap-5">
                {(result.recommendations ?? []).map((rec, index) => {
                  const scheme = WELFARE_SCHEMES.find((s) => s.id === rec.schemeId);
                  if (!scheme) return null;

                  const loc = getLocalizedScheme(scheme, languageMode);
                  const docsList = Array.isArray(rec.priorityDocuments)
                    ? rec.priorityDocuments
                    : loc.documents.slice(0, 3).map((d) => d.name);

                  return (
                    <article
                      key={rec.schemeId}
                      className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
                    >
                      <div className="space-y-3 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                          <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                            0{index + 1}.
                          </span>
                          {renderStatusIndicator(rec.matchStatus)}
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-slate-600">{loc.ministry}</span>
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                          <span className="text-slate-600 tabular-nums">{loc.estimatedTime}</span>
                        </div>

                        <h3 className="text-xl font-bold text-slate-900">{loc.name}</h3>

                        <p className="text-base font-semibold text-blue-800 tabular-nums">
                          {loc.benefitHeadline}
                        </p>

                        <p className="text-sm text-slate-700 leading-relaxed">
                          {rec.whyYouMatch || loc.summary}
                        </p>

                        <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5">
                              <FileText className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                              <span>{copy.docsToPrepare}</span>
                            </p>
                            <ul className="space-y-1 text-sm text-slate-600">
                              {docsList.map((doc) => (
                                <li key={doc} className="flex items-start gap-2">
                                  <span className="text-slate-400" aria-hidden="true">
                                    –
                                  </span>
                                  <span>{doc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5">
                              <Landmark className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                              <span>{copy.immediateNextStep}</span>
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {rec.nextBestAction || loc.applicationSteps[0]?.offlineOption}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenScheme(scheme)}
                          className="px-5 py-2.5 min-h-[44px] rounded-lg bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                        >
                          {copy.viewGuideBtn}
                        </button>
                        <a
                          href={scheme.officialPortal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2.5 min-h-[44px] rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors text-center whitespace-nowrap shrink-0"
                        >
                          {copy.officialPortalBtn}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Practical Document & Safeguard Tips */}
              {(result.clarifyingTips?.length ?? 0) > 0 && (
                <div className="pt-6 border-t border-slate-200">
                  <p className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                    <span>{copy.safeguardTipsTitle}</span>
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {result.clarifyingTips.map((tip, i) => (
                      <li key={i} className="text-sm text-slate-600 leading-relaxed">
                        <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                          0{i + 1}.
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
