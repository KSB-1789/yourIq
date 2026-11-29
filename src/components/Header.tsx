import React from 'react';
import { Brain, Info, History, ArrowLeft, Dumbbell, Award } from 'lucide-react';

interface HeaderProps {
  currentTab?: 'assessment' | 'exercises';
  onSelectTab?: (tab: 'assessment' | 'exercises') => void;
  onGoHome?: () => void;
  onReset?: () => void;
  onOpenAbout?: () => void;
  onOpenHistory?: () => void;
  historyCount?: number;
  isTesting?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab = 'assessment',
  onSelectTab,
  onGoHome,
  onReset,
  onOpenAbout,
  onOpenHistory,
  historyCount = 0,
  isTesting = false,
}) => {
  const handleHomeClick = () => {
    if (onGoHome) {
      onGoHome();
    } else if (onReset) {
      onReset();
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 lg:px-12 py-3">
        {/* Brand Clickable Home Button */}
        <button
          onClick={handleHomeClick}
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 text-left transition-opacity hover:opacity-85 cursor-pointer rounded-xl"
          title="Return to Home"
        >
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs transition-transform group-hover:scale-105">
            <Brain className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="block truncate text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
              Cognitive Assessment
            </span>
            <p className="text-xs text-slate-500 font-medium hidden sm:block truncate">
              Wechsler Psychometric Norming &amp; Training Suite
            </p>
          </div>
        </button>

        {/* Center Mode Switcher Tabs (Desktop) */}
        {!isTesting && onSelectTab && (
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs"
          >
            <button
              onClick={() => onSelectTab('assessment')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-semibold whitespace-nowrap transition-colors ${
                currentTab === 'assessment'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Assessment</span>
            </button>
            <button
              onClick={() => onSelectTab('exercises')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-semibold whitespace-nowrap transition-colors ${
                currentTab === 'exercises'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Training Gym</span>
            </button>
          </nav>
        )}

        {/* Action Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {onOpenHistory && (
            <button
              onClick={onOpenHistory}
              aria-label={`History (${historyCount})`}
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-slate-900 shadow-2xs"
            >
              <History className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="hidden xs:inline sm:inline">History</span>
              {historyCount > 0 && (
                <span className="rounded-full bg-slate-100 px-1.5 sm:px-2 py-0.5 text-[11px] font-bold text-slate-800 tabular-nums">
                  {historyCount}
                </span>
              )}
            </button>
          )}

          {onOpenAbout && (
            <button
              onClick={onOpenAbout}
              aria-label="Methodology"
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-slate-900 shadow-2xs"
            >
              <Info className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Methodology</span>
            </button>
          )}

          {isTesting && (
            <button
              onClick={handleHomeClick}
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap transition-colors hover:bg-slate-50 hover:text-slate-900 shadow-2xs"
              title="Exit current assessment and return home"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Exit to Home</span>
              <span className="sm:hidden">Exit</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Mode Switcher Bar */}
      {!isTesting && onSelectTab && (
        <nav
          aria-label="Mobile sections"
          className="md:hidden border-t border-slate-100 bg-slate-50/70 px-4 py-2"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 text-xs">
            <button
              onClick={() => onSelectTab('assessment')}
              className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold whitespace-nowrap transition-colors ${
                currentTab === 'assessment'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Assessment</span>
            </button>
            <button
              onClick={() => onSelectTab('exercises')}
              className={`flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold whitespace-nowrap transition-colors ${
                currentTab === 'exercises'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Dumbbell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Training Gym</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
