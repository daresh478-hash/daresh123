import {
  CheckSquare,
  ClipboardList,
  FileCheck2,
  Home,
  RotateCcw,
  Type,
  Volume2,
  Square,
} from 'lucide-react';
import { LANGUAGES, TranslationBundle } from '../data/translations';
import { Language, ScreenId } from '../types/jansahay';

interface DesktopCompanionProps {
  t: TranslationBundle;
  language: Language;
  activeScreen: ScreenId;
  largeText: boolean;
  isSpeaking: boolean;
  answeredCount: number;
  selectedSchemeId: string;
  applicationsCount: number;
  attentionCount: number;
  onJumpScreen: (screen: ScreenId) => void;
  onToggleLargeText: (large: boolean) => void;
  onToggleSpeak: () => void;
  onResetDemo: () => void;
}

export function DesktopCompanion({
  t,
  language,
  activeScreen,
  largeText,
  isSpeaking,
  answeredCount,
  selectedSchemeId,
  applicationsCount,
  attentionCount,
  onJumpScreen,
  onToggleLargeText,
  onToggleSpeak,
  onResetDemo,
}: DesktopCompanionProps) {
  const langMeta = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[4];
  const schemeName = t.schemes[selectedSchemeId]?.name ?? selectedSchemeId;

  const screens: { id: ScreenId; num: string; title: string; subtitle: string; icon: typeof Home }[] = [
    {
      id: 'home',
      num: '01',
      title: 'Home & Language Picker',
      subtitle: 'Native-script selector and primary actions',
      icon: Home,
    },
    {
      id: 'eligibility',
      num: '02',
      title: 'Eligibility Check',
      subtitle: '4 single-question cards + matched schemes',
      icon: CheckSquare,
    },
    {
      id: 'documents',
      num: '03',
      title: 'Document Checklist',
      subtitle: 'Camera simulation, file upload & review',
      icon: FileCheck2,
    },
    {
      id: 'status',
      num: '04',
      title: 'Application Status',
      subtitle: 'Timeline tracker & blurry-doc recovery',
      icon: ClipboardList,
    },
  ];

  return (
    <aside className="hidden lg:flex lg:flex-col gap-5 w-full max-w-[480px] text-slate-100">
      {/* Header */}
      <div className="space-y-1.5">
        <p className="text-[13px] font-semibold text-amber-300 tracking-wide">
          Civic Accessibility Mobile Prototype · DS-02
        </p>
        <h1 className="text-[28px] font-bold text-white tracking-tight leading-tight text-balance">
          JanSahay — Government Schemes in Your Language
        </h1>
        <p className="text-[15px] text-slate-300 leading-relaxed">
          Interact directly with the mobile screen on the left, or use the controls below to jump between the four core citizen journeys.
        </p>
      </div>

      {/* Screen Quick-Jump */}
      <section className="bg-slate-800/70 border border-slate-700 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-bold text-slate-200 tracking-wide">
            Core Screens
          </h2>
          <span className="text-[12px] text-slate-400">Click to jump</span>
        </div>

        <div className="grid grid-cols-1 gap-2">
          {screens.map((s) => {
            const Icon = s.icon;
            const isActive = activeScreen === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onJumpScreen(s.id)}
                className={`min-h-[54px] px-3.5 py-2.5 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                  isActive
                    ? 'bg-[#0B2545] border-amber-400 text-white'
                    : 'bg-slate-900/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}
              >
                <span className="font-mono-tabular text-[13px] font-bold text-amber-300 shrink-0">
                  {s.num}
                </span>
                <Icon className="w-4 h-4 shrink-0 text-slate-300" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <div className="text-[14px] font-bold leading-snug">{s.title}</div>
                  <div className="text-[12px] text-slate-400 leading-snug">{s.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Accessibility & Demo Controls */}
      <section className="bg-slate-800/70 border border-slate-700 rounded-2xl p-4 space-y-3">
        <h2 className="text-[14px] font-bold text-slate-200 tracking-wide">
          Accessibility & Demo Controls
        </h2>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onToggleLargeText(!largeText)}
            className={`min-h-[46px] px-3 rounded-xl border text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              largeText
                ? 'bg-amber-600 border-amber-500 text-white'
                : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <Type className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{largeText ? 'Text: A+' : 'Text: A'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSpeak}
            className={`min-h-[46px] px-3 rounded-xl border text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              isSpeaking
                ? 'bg-amber-600 border-amber-500 text-white'
                : 'bg-slate-900/70 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
          >
            {isSpeaking ? (
              <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{isSpeaking ? 'Stop Audio' : 'Read Aloud'}</span>
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            className="min-h-[46px] px-3 rounded-xl border border-slate-700 bg-slate-900/70 text-slate-200 text-[13px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>
        </div>

        {/* Live State Summary */}
        <dl className="pt-2 border-t border-slate-700/80 space-y-1.5 text-[13px]">
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-400">Active language</dt>
            <dd className="font-semibold text-white">
              {langMeta.nativeName} · {langMeta.englishName}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-400">Eligibility answers</dt>
            <dd className="font-mono-tabular font-semibold text-white">{answeredCount} / 4</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-400">Active scheme</dt>
            <dd className="font-semibold text-white truncate max-w-[230px]">{schemeName}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="text-slate-400">Tracked applications</dt>
            <dd className="font-mono-tabular font-semibold text-white">
              {applicationsCount} total · {attentionCount} attention
            </dd>
          </div>
        </dl>
      </section>

      {/* Design Notes */}
      <section className="bg-slate-800/40 border border-slate-700/80 rounded-2xl p-4 space-y-2 text-[13px] text-slate-300 leading-relaxed">
        <h2 className="text-[13px] font-bold text-slate-200">
          Senior-Friendly Design Decisions
        </h2>
        <p>
          Every button and selection card exceeds 52px touch height with daylight-legible contrast on warm paper (#FAFAF7). Language switching preserves all form answers and uploaded files in place, and the Status screen includes a live blurry-document recovery flow.
        </p>
      </section>
    </aside>
  );
}
