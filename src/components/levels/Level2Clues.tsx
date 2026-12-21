import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  LEVEL_2_CLUES,
  LEVEL_2_REQUIRED_CLUES,
  type CharacterPose,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level2CluesProps {
  config: LevelConfig;
  collectedClues: string[];
  completed: boolean;
  muted: boolean;
  onCollectClue: (clueId: string) => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level2Clues({
  config,
  collectedClues,
  completed,
  muted,
  onCollectClue,
  onComplete,
  onNextLevel,
}: Level2CluesProps) {
  const [hint, setHint] = useState<{ label: string; text: string } | null>(null);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [crateBounceKey, setCrateBounceKey] = useState(0);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [pose, setPose] = useState<CharacterPose>(
    completed ? 'happy' : 'calm'
  );
  const completeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (completed) setPose('happy');
  }, [completed]);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const collectedObjects = LEVEL_2_CLUES.filter((clue) =>
    collectedClues.includes(clue.id)
  );
  const collectedCount = collectedObjects.length;

  const handleClueClick = (clueId: string) => {
    const clue = LEVEL_2_CLUES.find((c) => c.id === clueId);
    if (!clue) return;

    if (collectedClues.includes(clueId)) {
      playSound('click', muted);
      return;
    }

    if (!clue.isGood) {
      playSound('error', muted);
      setPose('thoughtful');
      setShakeId(clue.id);
      setHint({
        label: clue.label,
        text: clue.rejectHint ?? 'ეს ვარიანტი სტუდენტს არ აწყობს.',
      });
      window.setTimeout(() => setShakeId(null), 280);
      return;
    }

    playSound('clue', muted);
    setHint(null);
    onCollectClue(clue.id);
    setCrateBounceKey((k) => k + 1);

    const nextCount = collectedCount + 1;
    setPopLabel(`${nextCount}/${LEVEL_2_REQUIRED_CLUES} იდეის ყუთში!`);
    setPopKey((k) => k + 1);

    if (nextCount >= LEVEL_2_REQUIRED_CLUES && !completed) {
      setPose('happy');
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
      completeTimerRef.current = window.setTimeout(() => {
        playSound('levelup', muted);
        onComplete();
      }, 420);
    } else {
      setPose('calm');
    }
  };

  const speechText = hint
    ? hint.text
    : collectedCount >= LEVEL_2_REQUIRED_CLUES
      ? 'სამივე სწორი მინიშნება ყუთშია! ლეველი 3 გაიხსნა.'
      : config.thesis;
  const speechTone = hint
    ? 'warn'
    : collectedCount >= LEVEL_2_REQUIRED_CLUES
      ? 'teal'
      : 'purple';

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Free-standing Character + Dynamic Speech Bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose={pose}
          size="stage"
          speech={speechText}
          speechTone={speechTone}
          speechLabel={
            hint ? 'რატომ არ აწყობს' : `ლეველი ${config.id} · ${config.title}`
          }
        />
      </aside>

      {/* Right: Collectible Clue Tokens + Illustrated Idea Box Crate */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup
          triggerKey={popKey}
          label={popLabel}
          tone="purple"
        />
        <ConfettiBurst
          triggerKey={crateBounceKey}
          count={12}
          colors={['#6D28D9', '#0F766E', '#2DD4BF', '#FACC15']}
        />

        {/* Clue Token Tray */}
        <div className="rounded-[22px] bg-[#FFFDF8] p-4 game-board sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#6D28D9]" aria-hidden="true" />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                ჩააგდე 3 სწორი მინიშნება
              </h1>
            </div>
            <span className="rounded-full border-2 border-[#6D28D9] bg-[#EDE9FE] px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-[#6D28D9]">
              {Math.min(collectedCount, LEVEL_2_REQUIRED_CLUES)}/
              {LEVEL_2_REQUIRED_CLUES}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {LEVEL_2_CLUES.map((clue) => {
              const collected = collectedClues.includes(clue.id);
              const isShaking = shakeId === clue.id;
              const isLastWrong = hint?.label === clue.label;

              return (
                <button
                  key={clue.id}
                  type="button"
                  onClick={() => handleClueClick(clue.id)}
                  className={`flex min-h-[68px] items-center justify-between gap-2 rounded-[14px] border-2 border-b-4 px-3.5 py-2.5 text-left text-xs font-extrabold leading-snug transition-all duration-150 active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] sm:text-[13px] ${
                    isShaking ? 'animate-jobly-shake' : ''
                  } ${
                    collected
                      ? 'border-[#0B5A54] bg-[#CCFBF1] text-[#0F172A] opacity-75'
                      : isLastWrong
                        ? 'border-[#C2410C] bg-[#FFEDD5] text-[#0F172A]'
                        : 'border-[#0F172A]/25 bg-white text-[#0F172A] shadow-sm hover:-translate-y-1 hover:border-[#6D28D9] hover:bg-[#F5F3FF]'
                  }`}
                >
                  <span>{clue.label}</span>
                  {collected ? (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F766E] text-white animate-jobly-stamp">
                      <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                  ) : isLastWrong ? (
                    <XCircle
                      className="h-5 w-5 shrink-0 text-[#C2410C]"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Open Idea Crate ("იდეის ყუთი") */}
        <div
          key={crateBounceKey}
          className={`relative ${crateBounceKey > 0 ? 'animate-jobly-crate' : ''}`}
        >
          {/* Open crate lid flaps framing the top */}
          <div className="pointer-events-none mx-4 flex justify-between -mb-2" aria-hidden="true">
            <div className="h-5 w-[44%] origin-bottom-left -skew-x-[18deg] rounded-tl-[10px] border-2 border-[#0F172A] bg-[#7C3AED]" />
            <div className="h-5 w-[44%] origin-bottom-right skew-x-[18deg] rounded-tr-[10px] border-2 border-[#0F172A] bg-[#7C3AED]" />
          </div>

          <div className="relative rounded-[20px] border-[3px] border-[#0F172A] border-b-[7px] bg-gradient-to-b from-[#6D28D9] to-[#5B21B6] p-4 shadow-[0_16px_34px_rgba(109,40,217,0.3)] sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-[8px] border-2 border-[#0F172A] bg-[#FACC15] text-xs font-extrabold text-[#0F172A]">
                  ★
                </span>
                <h2 className="text-base font-extrabold tracking-tight text-white">
                  იდეის ყუთი
                </h2>
              </div>
              <span className="text-xs font-extrabold tabular-nums text-[#EDE9FE]">
                ჯილდო: +{config.xpReward} XP
              </span>
            </div>

            {/* 3 Token Slots nestled inside the crate */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {Array.from({ length: LEVEL_2_REQUIRED_CLUES }).map((_, idx) => {
                const item = collectedObjects[idx];
                return (
                  <div
                    key={idx}
                    className={`flex min-h-[70px] items-center justify-center rounded-[12px] border-2 px-3 py-2 text-center text-xs font-extrabold leading-snug ${
                      item
                        ? 'border-[#0F172A] bg-[#CCFBF1] text-[#0F172A] shadow-sm animate-jobly-stamp'
                        : 'border-dashed border-white/55 bg-[#4C1D95]/50 text-[#EDE9FE]'
                    }`}
                  >
                    {item ? item.label : `სლოტი ${idx + 1}`}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#EDE9FE]">
                {collectedCount >= LEVEL_2_REQUIRED_CLUES
                  ? 'იდეის ყუთი შეივსო!'
                  : 'სწორი ბარათები აქ გროვდება'}
              </span>

              {completed && (
                <button
                  type="button"
                  onClick={onNextLevel}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[12px] px-5 py-2 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>ლეველი 3-ზე გადასვლა</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
