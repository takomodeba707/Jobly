import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';
import {
  LEVEL_1_CHOICES,
  LEVEL_1_REQUIRED_CONFLICTS,
  LEVEL_1_SCHEDULE,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level1ProblemProps {
  config: LevelConfig;
  markedConflicts: string[];
  selectedChoice: string | null;
  completed: boolean;
  muted: boolean;
  onMarkConflict: (slotId: string) => void;
  onSelectChoice: (choiceId: string) => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level1Problem({
  config,
  markedConflicts,
  selectedChoice,
  completed,
  muted,
  onMarkConflict,
  onSelectChoice,
  onComplete,
  onNextLevel,
}: Level1ProblemProps) {
  const [feedback, setFeedback] = useState<{
    tone: 'default' | 'teal' | 'warn';
    text: string;
  } | null>(null);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');

  const markedCount = markedConflicts.length;
  const conflictsDone = markedCount >= LEVEL_1_REQUIRED_CONFLICTS;
  const chosenOption = LEVEL_1_CHOICES.find((c) => c.id === selectedChoice);

  const handleSlotClick = (slotId: string, isConflict: boolean) => {
    if (!isConflict) {
      playSound('error', muted);
      setShakeId(slotId);
      setFeedback({
        tone: 'warn',
        text: 'ეს საათი თავისუფალია; წითელი კონფლიქტი მონიშნე.',
      });
      window.setTimeout(() => setShakeId(null), 280);
      return;
    }

    if (markedConflicts.includes(slotId)) {
      playSound('click', muted);
      return;
    }

    playSound('mark', muted);
    onMarkConflict(slotId);
    const nextCount = markedCount + 1;
    setPopLabel(`${nextCount}/${LEVEL_1_REQUIRED_CONFLICTS} კონფლიქტი!`);
    setPopKey((k) => k + 1);
    setFeedback({
      tone: 'teal',
      text:
        nextCount >= LEVEL_1_REQUIRED_CONFLICTS
          ? 'ორივე კონფლიქტი მოინიშნა! აირჩიე მთავარი პრობლემა.'
          : 'კარგია! მონიშნე მეორე წითელი კონფლიქტიც.',
    });
  };

  const handleChoiceClick = (
    choiceId: string,
    isCorrect: boolean,
    hint: string
  ) => {
    onSelectChoice(choiceId);
    if (isCorrect) {
      playSound('clue', muted);
      setFeedback({ tone: 'teal', text: hint });
    } else {
      playSound('error', muted);
      setFeedback({ tone: 'warn', text: hint });
    }
  };

  const handleConfirm = () => {
    if (!conflictsDone) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'ჯერ ორი წითელი კონფლიქტი მონიშნე გრაფიკში.',
      });
      return;
    }
    if (!chosenOption || !chosenOption.isCorrect) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'აირჩიე მთავარი პრობლემა ფიქსირებული ცვლების შესახებ.',
      });
      return;
    }
    playSound('levelup', muted);
    setPopLabel(`+${config.xpReward} XP`);
    setPopKey((k) => k + 1);
    onComplete();
  };

  const pose = completed ? 'happy' : 'thoughtful';
  const speechText = feedback ? feedback.text : config.thesis;
  const speechTone = feedback ? feedback.tone : 'default';

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Free-standing Character + Live Thesis/Hint Speech Bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose={pose}
          size="stage"
          speech={speechText}
          speechTone={speechTone}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: Tactile Student Clipboard Game Board */}
      <section className="relative">
        <FloatingXpPopup
          triggerKey={popKey}
          label={popLabel}
          tone="teal"
        />
        <ConfettiBurst
          triggerKey={completed ? 1 : 0}
          count={16}
          colors={['#0F766E', '#2DD4BF', '#FACC15', '#EA580C']}
        />

        {/* Metal Clipboard Clip perched on top of the game board */}
        <div
          className="relative z-20 mx-auto -mb-4 flex h-8 w-32 items-center justify-center rounded-t-[12px] border-2 border-[#0F172A] bg-gradient-to-b from-[#E2E8F0] to-[#94A3B8] shadow-sm"
          aria-hidden="true"
        >
          <div className="h-2.5 w-14 rounded-full border border-[#0F172A]/60 bg-[#475569]" />
        </div>

        <div className="relative rounded-[22px] bg-[#FFFDF8] p-4 pt-6 game-board sm:p-5 sm:pt-7">
          {/* Clear Mission Banner */}
          <div className="mb-3 rounded-[12px] border-2 border-[#C2410C]/40 bg-[#FFF7ED] px-3.5 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className="h-4 w-4 shrink-0 text-[#C2410C]"
                  aria-hidden="true"
                />
                <span className="text-xs font-extrabold text-[#0F172A] sm:text-sm">
                  მისია: აღმოაჩინე 2 პრობლემა (შეჯახება) გრაფიკში
                </span>
              </div>
              <span className="rounded-full border border-[#C2410C]/40 bg-white px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-[#C2410C]">
                ნაპოვნია {Math.min(markedCount, LEVEL_1_REQUIRED_CONFLICTS)}/
                {LEVEL_1_REQUIRED_CONFLICTS}
              </span>
            </div>
          </div>

          {/* Board Header */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <ClipboardList
                className="h-5 w-5 text-[#0F766E]"
                aria-hidden="true"
              />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                ნაბიჯი 1 · იპოვე პრობლემები გრაფიკში
              </h1>
            </div>

            {/* Visual conflict counter slots (2 stamps) */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: LEVEL_1_REQUIRED_CONFLICTS }).map((_, i) => {
                const filled = i < markedCount;
                return (
                  <span
                    key={i}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-extrabold transition-all duration-150 ${
                      filled
                        ? 'border-[#0B5A54] bg-[#2DD4BF] text-[#0F172A] animate-jobly-stamp'
                        : 'border-dashed border-[#EA580C] bg-[#FFEDD5] text-[#C2410C]'
                    }`}
                  >
                    {filled ? (
                      <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                    ) : (
                      '!'
                    )}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Interactive Weekly Schedule Tiles */}
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {LEVEL_1_SCHEDULE.map((slot) => {
              const isMarked = markedConflicts.includes(slot.id);
              const isShaking = shakeId === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleSlotClick(slot.id, slot.isConflict)}
                  className={`relative flex min-h-[118px] flex-col justify-between rounded-[14px] border-2 border-b-4 p-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] active:translate-y-0.5 active:border-b-2 ${
                    isShaking ? 'animate-jobly-shake' : ''
                  } ${
                    isMarked
                      ? 'border-[#0B5A54] bg-[#CCFBF1] text-[#0F172A] shadow-sm'
                      : slot.isConflict
                        ? 'border-[#C2410C] bg-[#FFEDD5] text-[#0F172A] ring-2 ring-[#EA580C]/25 hover:-translate-y-0.5 hover:bg-[#FED7AA]'
                        : 'border-[#CBD5E1] bg-[#F4F6F8] text-[#475569] hover:border-[#94A3B8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold text-[#0F172A]">
                      {slot.day}
                    </span>
                    <span className="text-[10px] font-bold tabular-nums text-[#475569]">
                      {slot.time}
                    </span>
                  </div>

                  <div className="my-1 text-xs font-extrabold leading-snug text-[#0F172A] sm:text-[13px]">
                    {slot.lecture}
                  </div>

                  {slot.isConflict ? (
                    isMarked ? (
                      <div className="inline-flex items-center gap-1 rounded-full bg-[#0F766E] px-2 py-0.5 text-[11px] font-extrabold text-white animate-jobly-stamp">
                        <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                        <span>{slot.conflictLabel}</span>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#EA580C] px-2 py-0.5 text-[11px] font-extrabold text-white shadow-sm">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          <span>{slot.conflictLabel}</span>
                        </div>
                        <div className="text-[10px] font-extrabold text-[#C2410C]">
                          შეჯახება · დააჭირე
                        </div>
                      </div>
                    )
                  ) : (
                    <span className="text-[11px] font-semibold text-[#64748B]">
                      კონფლიქტი არაა
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Step 2: Main Problem Selection Strip */}
          <div
            className={`rounded-[16px] border-2 p-3.5 transition-colors duration-200 sm:p-4 ${
              conflictsDone
                ? 'border-[#0F766E] bg-[#F0FDFA]'
                : 'border-[#CBD5E1] bg-[#F4F6F8]/85'
            }`}
          >
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-[#0F172A]">
                ნაბიჯი 2 · აირჩიე მთავარი პრობლემა
              </h2>
              <span
                className={`text-[11px] font-extrabold ${
                  conflictsDone ? 'text-[#0F766E]' : 'text-[#64748B]'
                }`}
              >
                {conflictsDone
                  ? 'მზადაა არჩევისთვის'
                  : 'ჯერ ორივე წითელი შეჯახება მონიშნე'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {LEVEL_1_CHOICES.map((choice) => {
                const active = selectedChoice === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() =>
                      handleChoiceClick(choice.id, choice.isCorrect, choice.hint)
                    }
                    className={`flex min-h-[54px] items-center justify-between gap-2 rounded-[12px] border-2 border-b-4 px-3.5 py-2 text-left text-xs font-extrabold leading-snug transition-all duration-150 active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] sm:text-[13px] ${
                      active && choice.isCorrect
                        ? 'border-[#0B5A54] bg-[#CCFBF1] text-[#0F172A]'
                        : active
                          ? 'border-[#C2410C] bg-[#FFEDD5] text-[#0F172A]'
                          : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:-translate-y-0.5 hover:border-[#0F766E]'
                    }`}
                  >
                    <span>{choice.label}</span>
                    {active && choice.isCorrect && (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#0F766E]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯილდო: +{config.xpReward} XP · ლეველი 2
            </span>

            {completed ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>ლეველი 2-ზე გადასვლა</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>დადასტურება</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
