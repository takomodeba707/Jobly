import { ArrowRight, RotateCcw, Sparkles, Star, Trophy } from 'lucide-react';
import {
  LEVEL_7_GRANT_TOTAL,
  LEVEL_7_IMPACT_LABEL,
  LEVEL_7_SLIDERS,
  LEVELS,
} from '../config/levels';
import { CharacterSlot } from './AssetSlot';
import { ConfettiBurst } from './GameEffects';

interface LevelCompleteModalProps {
  levelId: number;
  totalXp: number;
  completedCount: number;
  onNext: () => void;
  onStay: () => void;
  onRestartAll?: () => void;
}

export function LevelCompleteModal({
  levelId,
  totalXp,
  completedCount,
  onNext,
  onStay,
  onRestartAll,
}: LevelCompleteModalProps) {
  const config = LEVELS.find((lvl) => lvl.id === levelId);
  if (!config) return null;

  const isFinale = levelId === LEVELS.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/58 p-4 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-complete-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-[26px] bg-gradient-to-b from-[#CCFBF1] via-white to-white p-6 text-center game-board animate-jobly-pop">
        <ConfettiBurst triggerKey={levelId} count={isFinale ? 30 : 22} />

        {/* Celebratory glow behind happy character */}
        <div
          className="pointer-events-none absolute -top-12 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-radial from-[#FACC15]/45 via-[#2DD4BF]/25 to-transparent blur-xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mb-2 inline-flex items-center gap-1.5 rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-4 py-1 text-sm font-extrabold text-[#0F172A] shadow-sm">
          {isFinale ? (
            <Trophy className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
          ) : (
            <Star className="h-4 w-4 fill-white text-[#0F172A]" aria-hidden="true" />
          )}
          <span>+{config.xpReward} XP</span>
        </div>

        <div className="relative z-10 mb-2 flex justify-center">
          <CharacterSlot pose="happy" size="victory" />
        </div>

        {isFinale ? (
          <>
            <h2
              id="level-complete-title"
              className="relative z-10 mb-1.5 text-2xl font-extrabold text-[#0F172A]"
            >
              Jobly-ის ფიჩი დასრულდა!
            </h2>

            <div className="relative z-10 mb-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0F766E]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{LEVEL_7_IMPACT_LABEL}</span>
            </div>

            {/* Grant Breakdown Card */}
            <div className="relative z-10 mb-3 rounded-[14px] border-2 border-[#0F766E]/35 bg-[#F0FDFA] p-3 text-left">
              <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-[#0F766E]">
                <span>დადასტურებული გრანტი</span>
                <span className="tabular-nums">
                  {LEVEL_7_GRANT_TOTAL.toLocaleString('ka-GE')} ₾
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {LEVEL_7_SLIDERS.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-[10px] border border-[#CBD5E1] bg-white px-2 py-1.5"
                  >
                    <div className="text-[11px] font-bold text-[#475569]">
                      {s.shortLabel}
                    </div>
                    <div className="text-xs font-extrabold tabular-nums text-[#0F172A]">
                      {s.target.toLocaleString('ka-GE')} ₾
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Guest Session Summary */}
            <div className="relative z-10 mb-5 flex items-center justify-between rounded-[12px] border-2 border-[#CBD5E1] bg-[#F4F6F8] px-4 py-2.5 text-xs font-extrabold text-[#0F172A]">
              <span>სტუმრის სესია · {completedCount}/{LEVELS.length} ლეველი</span>
              <span className="tabular-nums text-[#0F766E]">
                ჯამი: {totalXp} XP
              </span>
            </div>
          </>
        ) : (
          <>
            <h2
              id="level-complete-title"
              className="relative z-10 mb-1.5 text-2xl font-extrabold text-[#0F172A]"
            >
              ლეველი {levelId + 1} გაიხსნა!
            </h2>

            <p className="relative z-10 mb-4 text-sm font-bold leading-relaxed text-[#475569]">
              {config.thesis}
            </p>

            <div className="relative z-10 mb-5 text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯამური ქულა: {totalXp} XP
            </div>
          </>
        )}

        <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={onStay}
            className="min-h-[48px] flex-1 rounded-[12px] px-4 py-2.5 text-sm font-extrabold game-btn-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            {isFinale ? 'რუკაზე დაბრუნება' : 'დარჩენა'}
          </button>

          {isFinale && onRestartAll ? (
            <button
              type="button"
              onClick={onRestartAll}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[12px] px-4 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>თავიდან თამაში</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-[12px] px-4 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <span>შემდეგი ლეველი</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
