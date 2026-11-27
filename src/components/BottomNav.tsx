import { CheckSquare, ClipboardList, FileCheck2, Home } from 'lucide-react';
import { TranslationBundle } from '../data/translations';
import { ScreenId } from '../types/jansahay';

interface BottomNavProps {
  t: TranslationBundle;
  activeScreen: ScreenId;
  attentionCount: number;
  onNavigate: (screen: ScreenId) => void;
}

export function BottomNav({
  t,
  activeScreen,
  attentionCount,
  onNavigate,
}: BottomNavProps) {
  const items: { id: ScreenId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'eligibility', label: t.nav.eligibility, icon: CheckSquare },
    { id: 'documents', label: t.nav.documents, icon: FileCheck2 },
    { id: 'status', label: t.nav.status, icon: ClipboardList },
  ];

  return (
    <nav
      aria-label="Primary"
      className="sticky bottom-0 z-30 h-16 bg-[#FFFFFF] border-t border-slate-300 grid grid-cols-4 items-stretch shrink-0"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative flex flex-col items-center justify-center gap-1 px-1 min-h-[52px] transition-colors ${
              isActive
                ? 'text-[#0B2545] bg-[#F1F5F9] font-bold'
                : 'text-slate-600 hover:text-[#111827] hover:bg-slate-50 font-medium'
            }`}
          >
            {isActive ? (
              <span
                aria-hidden="true"
                className="absolute top-0 left-3 right-3 h-[3px] bg-[#0B2545] rounded-b-sm"
              />
            ) : null}
            <span className="relative inline-flex items-center justify-center">
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 2} aria-hidden="true" />
              {item.id === 'status' && attentionCount > 0 ? (
                <span className="ml-1 text-[11px] font-mono-tabular font-bold text-[#C2410C]">
                  ({attentionCount})
                </span>
              ) : null}
            </span>
            <span className="text-[12px] leading-none whitespace-nowrap truncate max-w-full">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
