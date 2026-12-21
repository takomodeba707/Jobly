import { useState } from 'react';
import { Check, Sparkles, Trophy } from 'lucide-react';
import {
  LEVEL_7_GRANT_TOTAL,
  LEVEL_7_IMPACT_LABEL,
  LEVEL_7_SLIDERS,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';
import { LevelTimerBar } from '../LevelTimerBar';

interface Level7FinaleProps {
  config: LevelConfig;
  values: Record<string, number>;
  totalXp: number;
  completed: boolean;
  muted: boolean;
  onChangeSlider: (itemId: string, amount: number) => void;
  onResetLevel: () => void;
  onComplete: () => void;
  onOpenSummary: () => void;
}

export function Level7Finale({
  config,
  values,
  totalXp,
  completed,
  muted,
  onChangeSlider,
  onResetLevel,
  onComplete,
  onOpenSummary,
}: Level7FinaleProps) {
  const [feedback, setFeedback] = useState<{
    tone: 'teal' | 'warn';
    text: string;
  } | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [burstKey, setBurstKey] = useState(0);
  const [timerResetKey, setTimerResetKey] = useState(0);

  const currentTotal = LEVEL_7_SLIDERS.reduce(
    (sum, item) => sum + (values[item.id] ?? item.initial),
    0
  );

  const allExact = LEVEL_7_SLIDERS.every(
    (item) => (values[item.id] ?? item.initial) === item.target
  );

  const projectedXp = completed ? totalXp : totalXp + config.xpReward;

  const handleSliderChange = (id: string, target: number, next: number) => {
    onChangeSlider(id, next);
    if (next === target) {
      playSound('mark', muted);
    }
  };

  const handleFinish = () => {
    if (!allExact) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'დააყენე სლაიდერები: 15 000 · 10 000 · 5 000 ₾.',
      });
      return;
    }

    playSound('levelup', muted);
    setBurstKey((k) => k + 1);
    setPopLabel(`+${config.xpReward} XP!`);
    setPopKey((k) => k + 1);
    onComplete();
  };

  const handleRetry = () => {
    playSound('click', muted);
    onResetLevel();
    setFeedback(null);
    setTimerResetKey((k) => k + 1);
  };

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Happy Character under Pitch Spotlight */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose="happy"
          size="stage"
          floating
          speech={feedback ? feedback.text : config.thesis}
          speechTone={feedback ? feedback.tone : 'teal'}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: 3-Slider 30 000 ₾ Grant Finale Board */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup triggerKey={popKey} label={popLabel} tone="teal" />
        <ConfettiBurst
          triggerKey={burstKey}
          count={24}
          colors={['#0F766E', '#2DD4BF', '#FACC15', '#6D28D9', '#EA580C']}
        />

        <div className="rounded-[22px] bg-[#FFFDF8]/97 p-4 game-board sm:p-5">
          {/* Header with 20s Timer */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                30 000 ₾ გრანტის განაწილება
              </h1>
            </div>

            <LevelTimerBar
              totalSeconds={config.timeLimitSec ?? 20}
              paused={completed}
              resetSignal={timerResetKey}
              onRetry={handleRetry}
            />
          </div>

          {/* 3 Grant Sliders */}
          <div className="flex flex-col gap-3">
            {LEVEL_7_SLIDERS.map((item) => {
              const current = values[item.id] ?? item.initial;
              const matched = current === item.target;

              return (
                <div
                  key={item.id}
                  className={`rounded-[14px] border-2 p-3.5 transition-all duration-150 ${
                    matched
                      ? 'border-[#0B5A54] bg-[#CCFBF1]/55'
                      : 'border-[#CBD5E1] bg-white'
                  }`}
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-extrabold ${
                          matched
                            ? 'border-[#0B5A54] bg-[#0F766E] text-white'
                            : 'border-[#94A3B8] bg-[#F4F6F8] text-[#475569]'
                        }`}
                      >
                        {matched ? (
                          <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        ) : (
                          '•'
                        )}
                      </span>
                      <span className="text-xs font-extrabold leading-snug text-[#0F172A] sm:text-sm">
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold tabular-nums text-[#0F172A]">
                        {current.toLocaleString('ka-GE')} ₾
                      </span>
                      {!matched && (
                        <button
                          type="button"
                          onClick={() =>
                            handleSliderChange(item.id, item.target, item.target)
                          }
                          className="rounded-full border border-[#0F766E]/40 bg-[#F0FDFA] px-2 py-0.5 text-[11px] font-extrabold tabular-nums text-[#0F766E] hover:bg-[#CCFBF1]"
                        >
                          მიზანი: {item.target.toLocaleString('ka-GE')} ₾
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={item.max}
                    step={item.step}
                    value={current}
                    aria-label={item.label}
                    onChange={(e) =>
                      handleSliderChange(
                        item.id,
                        item.target,
                        Number(e.target.value)
                      )
                    }
                    className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-[#E2E8F0] accent-[#0F766E]"
                  />
                </div>
              );
            })}
          </div>

          {/* Total Bar + Impact Preview */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border-2 border-[#0F766E]/35 bg-[#F0FDFA] px-4 py-3">
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F766E] sm:text-sm">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{LEVEL_7_IMPACT_LABEL}</span>
            </div>
            <span
              className={`text-sm font-extrabold tabular-nums ${
                currentTotal === LEVEL_7_GRANT_TOTAL
                  ? 'text-[#0F766E]'
                  : 'text-[#C2410C]'
              }`}
            >
              ჯამი: {currentTotal.toLocaleString('ka-GE')} /{' '}
              {LEVEL_7_GRANT_TOTAL.toLocaleString('ka-GE')} ₾
            </span>
          </div>

          {/* Action Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#475569]">
              +{config.xpReward} XP · ჯამი: {projectedXp} XP
            </span>

            {completed ? (
              <button
                type="button"
                onClick={onOpenSummary}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>შეჯამების ნახვა · {totalXp} XP</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                <span>
                  ფიჩის დასრულება · +{config.xpReward} XP
                </span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
