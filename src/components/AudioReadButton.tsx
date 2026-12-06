import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import type { LanguageMode } from '../data/schemes';
import { UI_COPY } from '../data/uiCopy';

interface AudioReadButtonProps {
  text: string;
  languageMode: LanguageMode;
  className?: string;
}

export function AudioReadButton({ text, languageMode, className = '' }: AudioReadButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (supported && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported]);

  useEffect(() => {
    if (supported && isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, languageMode]);

  if (!supported || !text.trim()) {
    return null;
  }

  const handleToggle = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang =
      languageMode === 'te' ? 'te-IN' : languageMode === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = languageMode === 'simple' ? 0.88 : 0.96;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const copy = UI_COPY[languageMode];

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSpeaking}
      className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
        isSpeaking
          ? 'bg-blue-700 text-white border-blue-700 hover:bg-blue-800'
          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:text-slate-900'
      } ${className}`}
    >
      {isSpeaking ? (
        <>
          <Square className="w-4 h-4 fill-current" aria-hidden="true" />
          <span>{copy.stopListenLabel}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4" aria-hidden="true" />
          <span>{copy.listenLabel}</span>
        </>
      )}
    </button>
  );
}
