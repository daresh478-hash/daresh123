import { ArrowLeft, ArrowRight, Check, Edit3 } from 'lucide-react';
import { motion } from 'motion/react';
import { evaluateEligibility } from '../../data/schemes';
import { TranslationBundle } from '../../data/translations';
import {
  AgeGroup,
  EligibilityAnswers,
  IncomeBand,
  Occupation,
  RegionType,
  SchemeCategory,
} from '../../types/jansahay';

interface EligibilityScreenProps {
  t: TranslationBundle;
  largeText: boolean;
  step: number; // 0..3 for questions, 4 for results
  answers: EligibilityAnswers;
  activeCategoryFilter: SchemeCategory;
  onUpdateAnswer: <K extends keyof EligibilityAnswers>(
    key: K,
    value: EligibilityAnswers[K]
  ) => void;
  onChangeStep: (step: number) => void;
  onChangeFilter: (cat: SchemeCategory) => void;
  onApplyScheme: (schemeId: string) => void;
}

export function EligibilityScreen({
  t,
  largeText,
  step,
  answers,
  activeCategoryFilter,
  onUpdateAnswer,
  onChangeStep,
  onChangeFilter,
  onApplyScheme,
}: EligibilityScreenProps) {
  const titleSize = largeText ? 'text-[24px]' : 'text-[21px]';
  const optionTitleSize = largeText ? 'text-[19px]' : 'text-[17px]';
  const bodySize = largeText ? 'text-[17px]' : 'text-[15px]';

  // Results View (step === 4)
  if (step >= 4) {
    const allMatches = evaluateEligibility(answers);
    const filteredMatches =
      activeCategoryFilter === 'all'
        ? allMatches
        : allMatches.filter((m) => m.scheme.category === activeCategoryFilter);

    const filterTabs: SchemeCategory[] = ['all', 'farming', 'health', 'pension', 'housing'];

    return (
      <div className="p-4 pb-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className={`${titleSize} font-bold text-[#111827] leading-tight text-balance`}>
              {t.eligibility.resultsTitle}
            </h1>
            <p className={`${bodySize} text-slate-700 mt-1`}>
              {t.eligibility.resultsSubtitle(allMatches.length)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChangeStep(0)}
            className="min-h-[44px] px-3 rounded-xl border border-slate-300 bg-[#FFFFFF] text-[14px] font-bold text-[#0B2545] flex items-center gap-1.5 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Edit3 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.eligibility.editAnswersBtn}</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.eligibility.resultsTitle}
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {filterTabs.map((cat) => {
            const isActive = activeCategoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeFilter(cat)}
                className={`min-h-[44px] px-3.5 rounded-xl text-[14px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-[#FFFFFF] border border-slate-300 text-[#111827] hover:bg-slate-100'
                }`}
              >
                {t.eligibility.filterTabs[cat]}
              </button>
            );
          })}
        </div>

        {filteredMatches.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-slate-300 rounded-2xl p-5 text-center space-y-3">
            <p className={`${bodySize} text-slate-700`}>{t.eligibility.noSchemesInCategory}</p>
            <button
              type="button"
              onClick={() => onChangeFilter('all')}
              className="min-h-[48px] px-5 rounded-xl bg-[#0B2545] text-white text-[15px] font-bold"
            >
              {t.eligibility.filterTabs.all}
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {filteredMatches.map(({ scheme, reasonKeys }) => {
              const sCopy = t.schemes[scheme.id];
              return (
                <article
                  key={scheme.id}
                  className="bg-[#FFFFFF] border border-slate-300 rounded-2xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-slate-600">
                    <span>{sCopy.categoryLabel}</span>
                    <span className="font-mono-tabular font-bold text-[#0F5132] text-[15px]">
                      {scheme.benefitAmount}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-[19px] font-bold text-[#111827] leading-snug">
                      {sCopy.name}
                    </h2>
                    <p className={`${bodySize} text-slate-700 mt-1 leading-relaxed`}>
                      {sCopy.shortDesc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 space-y-1">
                    <p className="text-[13px] font-bold text-[#0B2545]">
                      {t.eligibility.whyQualifyLabel}
                    </p>
                    <ul className="space-y-1">
                      {reasonKeys.map((rKey) => (
                        <li
                          key={rKey}
                          className="text-[14px] text-slate-700 flex items-start gap-2 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{t.eligibility.reasons[rKey]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyScheme(scheme.id)}
                    className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-[#0B2545] text-white text-[16px] font-bold flex items-center justify-center gap-2 hover:bg-[#133863] active:scale-[0.99] transition-all"
                  >
                    <span>{t.eligibility.applyNowBtn}</span>
                    <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Question Steps 0..3
  const stepConfigs = [
    {
      key: 'ageGroup' as const,
      question: t.eligibility.questions.ageGroup,
      options: (['18_39', '40_59', '60_plus'] as AgeGroup[]).map((id) => ({
        id,
        ...t.eligibility.questions.ageGroup.options[id],
      })),
    },
    {
      key: 'occupation' as const,
      question: t.eligibility.questions.occupation,
      options: (['farmer', 'worker', 'homemaker', 'retired'] as Occupation[]).map((id) => ({
        id,
        ...t.eligibility.questions.occupation.options[id],
      })),
    },
    {
      key: 'incomeBand' as const,
      question: t.eligibility.questions.incomeBand,
      options: (['under_1l', '1l_2_5l', '2_5l_5l', 'above_5l'] as IncomeBand[]).map((id) => ({
        id,
        ...t.eligibility.questions.incomeBand.options[id],
      })),
    },
    {
      key: 'region' as const,
      question: t.eligibility.questions.region,
      options: (['rural', 'urban', 'tribal_hill'] as RegionType[]).map((id) => ({
        id,
        ...t.eligibility.questions.region.options[id],
      })),
    },
  ];

  const current = stepConfigs[step];
  const selectedVal = answers[current.key];
  const progressPct = ((step + 1) / 4) * 100;

  return (
    <div className="p-4 pb-6 flex flex-col min-h-full justify-between gap-5">
      <div className="space-y-4">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[14px] font-bold text-[#0B2545]">
            <span>{t.eligibility.stepLabel(step + 1, 4)}</span>
            <span className="font-mono-tabular text-slate-600">{Math.round(progressPct)}%</span>
          </div>
          <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0B2545] rounded-full transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Single-Question Card */}
        <motion.div
          key={current.key}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <h1 className={`${titleSize} font-bold text-[#111827] leading-snug text-balance`}>
              {current.question.title}
            </h1>
            <p className={`${bodySize} text-slate-700 leading-relaxed`}>
              {current.question.helper}
            </p>
          </div>

          <div className="space-y-2.5" role="radiogroup" aria-label={current.question.title}>
            {current.options.map((opt) => {
              const isSelected = selectedVal === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onUpdateAnswer(current.key, opt.id as never)}
                  className={`w-full min-h-[64px] p-4 rounded-2xl border-2 flex items-center justify-between gap-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0B2545] bg-[#EFF6FF] text-[#0B2545]'
                      : 'border-slate-300 bg-[#FFFFFF] text-[#111827] hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`${optionTitleSize} font-bold leading-snug`}>
                      {opt.label}
                    </div>
                    <div
                      className={`text-[14px] mt-0.5 leading-snug ${
                        isSelected ? 'text-[#1E3A8A]' : 'text-slate-600'
                      }`}
                    >
                      {opt.desc}
                    </div>
                  </div>

                  <span
                    className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'border-[#0B2545] bg-[#0B2545] text-white'
                        : 'border-slate-400 bg-white'
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" aria-hidden="true" /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom Action Bar */}
      <div className="space-y-2 pt-2">
        {!selectedVal ? (
          <p className="text-[13px] font-medium text-slate-600 text-center">
            {t.eligibility.selectPrompt}
          </p>
        ) : null}

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => (step > 0 ? onChangeStep(step - 1) : onChangeStep(-1))}
            className="min-h-[54px] px-4 rounded-xl border-2 border-slate-300 bg-[#FFFFFF] text-[#111827] text-[16px] font-bold flex items-center justify-center gap-2 hover:bg-slate-50"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.eligibility.backBtn}</span>
          </button>

          <button
            type="button"
            disabled={!selectedVal}
            onClick={() => onChangeStep(step + 1)}
            className={`min-h-[54px] px-4 rounded-xl text-[16px] font-bold flex items-center justify-center gap-2 transition-colors ${
              selectedVal
                ? 'bg-[#0B2545] text-white hover:bg-[#133863]'
                : 'bg-slate-300 text-slate-600 cursor-not-allowed'
            }`}
          >
            <span>{step === 3 ? t.eligibility.seeSchemesBtn : t.eligibility.nextBtn}</span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
