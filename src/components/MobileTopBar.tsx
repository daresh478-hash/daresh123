import { ArrowLeft, Globe, Volume2, Square } from 'lucide-react';
import { LANGUAGES, TranslationBundle } from '../data/translations';
import { Language } from '../types/jansahay';

interface MobileTopBarProps {
  t: TranslationBundle;
  language: Language;
  title?: string;
  showBack: boolean;
  isSpeaking: boolean;
  onBack: () => void;
  onOpenLanguageModal: () => void;
  onToggleSpeak: () => void;
}

export function MobileTopBar({
  t,
  language,
  title,
  showBack,
  isSpeaking,
  onBack,
  onOpenLanguageModal,
  onToggleSpeak,
}: MobileTopBarProps) {
  const currentLangMeta = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[4];

  return (
    <header className="sticky top-0 z-30 h-14 px-3 bg-[#FFFFFF] border-b border-slate-300 flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2 min-w-0">
        {showBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label={t.topBar.back}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#111827] hover:bg-slate-100 active:bg-slate-200 transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        ) : null}
        <span className="text-[18px] font-bold tracking-tight text-[#0B2545] truncate whitespace-nowrap">
          {title || t.appName}
        </span>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onToggleSpeak}
          aria-label={isSpeaking ? t.topBar.stopListening : t.topBar.listen}
          className={`min-h-[44px] px-2.5 rounded-xl border text-[13px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
            isSpeaking
              ? 'bg-[#C2410C] text-white border-[#C2410C]'
              : 'bg-[#FAFAF7] text-[#111827] border-slate-300 hover:bg-slate-100'
          }`}
        >
          {isSpeaking ? (
            <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
          ) : (
            <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{isSpeaking ? t.topBar.stopListening : t.topBar.listen}</span>
        </button>

        <button
          type="button"
          onClick={onOpenLanguageModal}
          aria-label={t.topBar.changeLanguage}
          className="min-h-[44px] px-2.5 rounded-xl bg-[#0B2545] text-white text-[13px] font-semibold flex items-center gap-1.5 hover:bg-[#133863] transition-colors whitespace-nowrap shrink-0"
        >
          <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{currentLangMeta.nativeName}</span>
        </button>
      </div>
    </header>
  );
}
