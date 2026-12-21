import { useEffect } from 'react';
import { Play, Star } from 'lucide-react';
import { GRANT_GOAL_LABEL, LEVELS } from '../config/levels';
import { CampusBackdrop, CharacterSlot } from './AssetSlot';

interface TitleScreenProps {
  xp: number;
  currentLevel: number;
  completedCount: number;
  onStart: () => void;
}

export function TitleScreen({
  xp,
  currentLevel,
  completedCount,
  onStart,
}: TitleScreenProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStart]);

  const hasProgress = xp > 0 || completedCount > 0 || currentLevel > 1;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-6 sm:px-6 lg:h-screen">
      <CampusBackdrop sceneMode="title" />

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-end gap-4 animate-jobly-enter lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
        {/* Left: Stylized Game Title Emblem + Chunky Start Button */}
        <section className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Compact Grant Goal Ribbon (not a website pill bar) */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[#0F172A] border-b-4 bg-[#CCFBF1] px-3.5 py-1 text-xs font-extrabold text-[#0F172A] shadow-sm">
            <Star className="h-3.5 w-3.5 fill-[#FACC15] text-[#0F172A]" aria-hidden="true" />
            <span>
              {LEVELS.length} ლეველი · {GRANT_GOAL_LABEL} გრანტი
            </span>
          </div>

          {/* Bold Game Wordmark Lockup */}
          <div className="mb-3 flex items-center gap-3.5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] border-[3px] border-[#0F172A] border-b-[6px] bg-[#0F766E] shadow-[0_12px_24px_rgba(15,23,42,0.2)] sm:h-[72px] sm:w-[72px]">
              <svg
                width="42"
                height="42"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M29 9v18.5c0 5.6-3.9 9.5-9.6 9.5-3.7 0-6.6-1.6-8.2-4.2l4.7-2.9c.7 1.3 1.8 2 3.3 2 2.3 0 3.7-1.6 3.7-4.5V9H29Z"
                  fill="#FFFFFF"
                />
                <circle cx="35.5" cy="14" r="4.5" fill="#FACC15" />
              </svg>
            </div>
            <h1 className="text-6xl font-extrabold tracking-tight text-[#0F172A] drop-shadow-[0_4px_0_rgba(255,255,255,0.95)] sm:text-7xl">
              Jobly
            </h1>
          </div>

          <p className="mb-6 max-w-md text-lg font-extrabold leading-snug text-[#0F172A] drop-shadow-[0_2px_0_rgba(255,255,255,0.9)] sm:text-xl">
            იპოვე სტუდენტური სამსახური ლექციებთან შეჯახების გარეშე.
          </p>

          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex min-h-[60px] items-center justify-center gap-3 rounded-[16px] px-9 py-3.5 text-lg font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E]"
            >
              <Play
                className="h-5 w-5 fill-current transition-transform duration-150 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>{hasProgress ? 'გაგრძელება' : 'თამაშის დაწყება'}</span>
            </button>

            {hasProgress && (
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0F172A] bg-white/95 px-3.5 py-1.5 text-sm font-extrabold tabular-nums text-[#0F172A] shadow-sm">
                <Star className="h-4 w-4 fill-[#FACC15] text-[#0F172A]" aria-hidden="true" />
                <span>{xp} XP</span>
                <span className="text-[#94A3B8]">·</span>
                <span className="text-[#0F766E]">
                  {currentLevel}/{LEVELS.length}
                </span>
              </div>
            )}
          </div>

          <p className="mt-5 text-xs font-extrabold tracking-wide text-[#0F172A]/75 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
            Enter / Space — დაწყება · ქულა ინახება სტუმრის რეჟიმში
          </p>
        </section>

        {/* Right: Calm character standing directly in the campus courtyard */}
        <section className="flex justify-center">
          <CharacterSlot pose="calm" size="hero" floating />
        </section>
      </div>
    </main>
  );
}
