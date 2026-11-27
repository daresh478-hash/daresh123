import { Check, X } from 'lucide-react';
import { LANGUAGES, TranslationBundle } from '../data/translations';
import { Language } from '../types/jansahay';

interface LanguageModalProps {
  isOpen: boolean;
  t: TranslationBundle;
  currentLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  onClose: () => void;
}

export function LanguageModal({
  isOpen,
  t,
  currentLanguage,
  onSelectLanguage,
  onClose,
}: LanguageModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      className="absolute inset-0 z-50 bg-slate-900/60 flex items-end justify-center"
    >
      <div className="w-full bg-[#FFFFFF] rounded-t-3xl border-t border-slate-300 p-5 pb-6 max-h-[85%] overflow-y-auto shadow-2xl">
        <div className="w-10 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h2 id="language-modal-title" className="text-[20px] font-bold text-[#111827]">
              {t.topBar.chooseLanguageTitle}
            </h2>
            <p className="text-[15px] text-slate-700 mt-1 leading-snug">
              {t.topBar.chooseLanguageSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.topBar.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-slate-300 text-[#111827] hover:bg-slate-100 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLanguage;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  onSelectLanguage(lang.code);
                  onClose();
                }}
                className={`w-full min-h-[58px] px-4 py-3 rounded-2xl border-2 flex items-center justify-between text-left transition-colors ${
                  isSelected
                    ? 'border-[#0B2545] bg-[#EFF6FF] text-[#0B2545]'
                    : 'border-slate-300 bg-white text-[#111827] hover:bg-slate-50'
                }`}
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="text-[19px] font-bold">{lang.nativeName}</span>
                  <span className="text-[14px] text-slate-600 font-medium">{lang.englishName}</span>
                </div>
                {isSelected ? (
                  <span className="w-7 h-7 rounded-full bg-[#0B2545] text-white flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
