import {
  ArrowRight,
  ChevronRight,
  HeartPulse,
  Home,
  Sprout,
  UserCheck,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { LANGUAGES, TranslationBundle } from '../../data/translations';
import { Language, SchemeCategory } from '../../types/jansahay';

interface HomeScreenProps {
  t: TranslationBundle;
  language: Language;
  largeText: boolean;
  activeAppCount: number;
  attentionAppCount: number;
  onSelectLanguage: (lang: Language) => void;
  onToggleLargeText: (large: boolean) => void;
  onStartEligibility: () => void;
  onBrowseCategory: (category: Exclude<SchemeCategory, 'all'>) => void;
  onOpenStatus: () => void;
}

export function HomeScreen({
  t,
  language,
  largeText,
  activeAppCount,
  attentionAppCount,
  onSelectLanguage,
  onToggleLargeText,
  onStartEligibility,
  onBrowseCategory,
  onOpenStatus,
}: HomeScreenProps) {
  const categories: {
    id: Exclude<SchemeCategory, 'all'>;
    icon: typeof UserCheck;
  }[] = [
    { id: 'pension', icon: UserCheck },
    { id: 'health', icon: HeartPulse },
    { id: 'farming', icon: Sprout },
    { id: 'housing', icon: Home },
  ];

  const bodySize = largeText ? 'text-[19px]' : 'text-[17px]';
  const headingSize = largeText ? 'text-[26px]' : 'text-[23px]';

  return (
    <div className="p-4 pb-6 space-y-5">
      {/* Native-script Language-First Picker */}
      <section aria-labelledby="home-lang-heading">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h2 id="home-lang-heading" className="text-[14px] font-bold text-slate-700">
            {t.home.languageSectionTitle}
          </h2>
          <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => onToggleLargeText(false)}
              aria-pressed={!largeText}
              className={`min-h-[34px] px-2.5 rounded-lg text-[13px] font-bold whitespace-nowrap transition-colors ${
                !largeText ? 'bg-[#FFFFFF] text-[#0B2545] shadow-sm' : 'text-slate-700'
              }`}
            >
              {t.home.textStandard}
            </button>
            <button
              type="button"
              onClick={() => onToggleLargeText(true)}
              aria-pressed={largeText}
              className={`min-h-[34px] px-2.5 rounded-lg text-[13px] font-bold whitespace-nowrap transition-colors ${
                largeText ? 'bg-[#FFFFFF] text-[#0B2545] shadow-sm' : 'text-slate-700'
              }`}
            >
              {t.home.textLarge}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {LANGUAGES.map((lang) => {
            const isActive = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => onSelectLanguage(lang.code)}
                aria-pressed={isActive}
                className={`min-h-[54px] px-2.5 py-2 rounded-xl border-2 flex flex-col items-center justify-center text-center transition-colors ${
                  isActive
                    ? 'border-[#0B2545] bg-[#0B2545] text-white'
                    : 'border-slate-300 bg-[#FFFFFF] text-[#111827] hover:bg-slate-50'
                }`}
              >
                <span className="text-[16px] font-bold leading-tight whitespace-nowrap">
                  {lang.nativeName}
                </span>
                <span
                  className={`text-[11px] mt-0.5 leading-none ${
                    isActive ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Primary Focal Anchor Card */}
      <section className="bg-[#FFFFFF] border border-slate-300 rounded-2xl p-5 space-y-4">
        <div className="space-y-2">
          <p className="text-[13px] font-bold text-[#0F5132]">{t.tagline}</p>
          <h1 className={`${headingSize} font-bold text-[#111827] leading-tight text-balance`}>
            {t.home.heroTitle}
          </h1>
          <p className={`${bodySize} text-slate-700 leading-relaxed`}>
            {t.home.heroSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onStartEligibility}
          className="w-full min-h-[56px] px-5 py-3.5 rounded-xl bg-[#0B2545] text-white text-[18px] font-bold flex items-center justify-between gap-3 hover:bg-[#133863] active:scale-[0.99] transition-all"
        >
          <span>{t.home.primaryCta}</span>
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </button>
      </section>

      {/* Track Existing Applications */}
      <section>
        <button
          type="button"
          onClick={onOpenStatus}
          className={`w-full min-h-[64px] p-4 rounded-2xl border flex items-center justify-between gap-3 text-left transition-colors ${
            attentionAppCount > 0
              ? 'bg-[#FFF7ED] border-[#C2410C] hover:bg-[#FFEDD5]'
              : 'bg-[#FFFFFF] border-slate-300 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-start gap-3 min-w-0">
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                attentionAppCount > 0
                  ? 'bg-[#C2410C] text-white'
                  : 'bg-[#ECFDF5] text-[#0F5132]'
              }`}
            >
              {attentionAppCount > 0 ? (
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <div className="text-[17px] font-bold text-[#111827] leading-snug">
                {t.home.trackTitle}
              </div>
              <div
                className={`text-[14px] font-semibold mt-0.5 ${
                  attentionAppCount > 0 ? 'text-[#9A3412]' : 'text-[#0F5132]'
                }`}
              >
                {t.home.trackActiveSummary(activeAppCount, attentionAppCount)}
              </div>
            </div>
          </div>

          <span className="flex items-center gap-1 text-[14px] font-bold text-[#0B2545] whitespace-nowrap shrink-0">
            <span>{t.home.trackActionLabel}</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>
      </section>

      {/* Browse by Need */}
      <section aria-labelledby="home-categories-heading" className="space-y-2.5">
        <h2 id="home-categories-heading" className="text-[16px] font-bold text-[#111827]">
          {t.home.categoriesTitle}
        </h2>
        <div className="bg-[#FFFFFF] border border-slate-300 rounded-2xl divide-y divide-slate-200 overflow-hidden">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const copy = t.home.categories[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onBrowseCategory(cat.id)}
                className="w-full min-h-[64px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 active:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-slate-100 text-[#0B2545] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[16px] font-bold text-[#111827] leading-snug">
                      {copy.title}
                    </div>
                    <div className="text-[14px] text-slate-600 leading-snug mt-0.5">
                      {copy.desc}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-500 shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
