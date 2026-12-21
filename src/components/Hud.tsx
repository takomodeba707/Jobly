import { Home, Lock, RotateCcw, Star, Volume2, VolumeX } from 'lucide-react';
import { GRANT_GOAL_LABEL, LEVELS } from '../config/levels';

interface HudProps {
  currentLevel: number;
  unlockedLevel: number;
  completedLevels: number[];
  xp: number;
  muted: boolean;
  onSelectLevel: (levelId: number) => void;
  onGoHome: () => void;
  onToggleMute: () => void;
  onReset: () => void;
}

export function Hud({
  currentLevel,
  unlockedLevel,
  completedLevels,
  xp,
  muted,
  onSelectLevel,
  onGoHome,
  onToggleMute,
  onReset,
}: HudProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 p-3 sm:p-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-2 sm:flex-nowrap sm:items-center">
        {/* Top-left Floating Game Cluster: Home + XP Star Counter + Goal */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Jobly მთავარ ეკრანზე დაბრუნება"
            title="მთავარი"
            className="flex h-11 w-11 items-center justify-center rounded-full game-btn-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <Home className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
          </button>

          <div className="flex h-11 items-center gap-2 rounded-full border-2 border-[#0F172A] border-b-4 bg-white px-3.5 shadow-[0_6px_16px_rgba(15,23,42,0.14)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] border border-[#CA8A04] text-[#0F172A]">
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
            <span className="text-sm font-extrabold tabular-nums text-[#0F172A]">
              {xp} XP
            </span>
            <span className="hidden h-4 w-[2px] rounded-full bg-[#CBD5E1] sm:block" />
            <span className="hidden text-xs font-extrabold text-[#0F766E] sm:block">
              {GRANT_GOAL_LABEL}
            </span>
          </div>
        </div>

        {/* Top-center Floating Level Map Node Trail (1 — 2 — 3 — 4 — 5 — 6 — 7) */}
        <nav
          aria-label="ლეველების რუკა"
          className="pointer-events-auto order-3 flex w-full items-center justify-center sm:order-2 sm:w-auto"
        >
          <div className="relative flex items-center gap-1 rounded-full border-2 border-[#0F172A] border-b-4 bg-[#FFFFFF]/95 px-2.5 py-1.5 shadow-[0_8px_20px_rgba(15,23,42,0.14)] backdrop-blur-sm sm:gap-1.5 sm:px-3.5">
            {/* Path connector line behind nodes */}
            <div
              className="pointer-events-none absolute right-5 left-5 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-[#CBD5E1]"
              aria-hidden="true"
            />
            {LEVELS.map((lvl) => {
              const unlocked = lvl.id <= unlockedLevel;
              const active = lvl.id === currentLevel;
              const completed = completedLevels.includes(lvl.id);

              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onSelectLevel(lvl.id)}
                  aria-current={active ? 'step' : undefined}
                  aria-label={`ლეველი ${lvl.id}: ${lvl.title}`}
                  title={
                    unlocked
                      ? `${lvl.id}/7 · ${lvl.title}`
                      : 'ჯერ დაასრულე წინა ლეველი'
                  }
                  className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-extrabold tabular-nums transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:h-9 sm:w-9 ${
                    active
                      ? 'scale-110 border-[#0F172A] bg-[#0F766E] text-white shadow-[0_0_0_3px_#CCFBF1]'
                      : completed
                        ? 'border-[#0B5A54] bg-[#2DD4BF] text-[#0F172A] hover:scale-105'
                        : unlocked
                          ? 'border-[#0F172A] bg-white text-[#0F172A] hover:scale-105 hover:bg-[#CCFBF1]'
                          : 'cursor-not-allowed border-[#94A3B8] bg-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  {unlocked ? (
                    completed && !active ? (
                      <Star
                        className="h-3.5 w-3.5 fill-[#0F172A] text-[#0F172A]"
                        aria-hidden="true"
                      />
                    ) : (
                      lvl.id
                    )
                  ) : (
                    <Lock className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              );
            })}
            <span className="relative z-10 ml-1.5 hidden text-xs font-extrabold tabular-nums text-[#0F766E] md:inline">
              {currentLevel}/{LEVELS.length}
            </span>
          </div>
        </nav>

        {/* Top-right Floating Controls Cluster */}
        <div className="pointer-events-auto order-2 flex items-center gap-1.5 sm:order-3">
          <span className="hidden rounded-full border-2 border-[#0F172A]/20 bg-white/90 px-2.5 py-1 text-[11px] font-extrabold text-[#475569] shadow-sm md:inline">
            სტუმარი
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'ხმის ჩართვა' : 'ხმის გამორთვა'}
            title={muted ? 'ხმის ჩართვა' : 'ხმის გამორთვა'}
            className="flex h-11 w-11 items-center justify-center rounded-full game-btn-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            {muted ? (
              <VolumeX className="h-4 w-4 text-[#475569]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            aria-label="პროგრესის განულება"
            title="პროგრესის განულება"
            className="flex h-11 w-11 items-center justify-center rounded-full game-btn-surface hover:!border-[#C2410C] hover:!bg-[#FFEDD5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <RotateCcw className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
