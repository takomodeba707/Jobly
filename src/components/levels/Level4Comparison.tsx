import { useState } from 'react';
import { ArrowRight, Check, Scale } from 'lucide-react';
import {
  LEVEL_4_ITEMS,
  LEVEL_4_REQUIRED_PER_SIDE,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level4ComparisonProps {
  config: LevelConfig;
  selectedAdvantages: string[];
  selectedCompetitors: string[];
  completed: boolean;
  muted: boolean;
  onAddAdvantage: (advId: string) => void;
  onAddCompetitor: (compId: string) => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level4Comparison({
  config,
  selectedAdvantages,
  selectedCompetitors,
  completed,
  muted,
  onAddAdvantage,
  onAddCompetitor,
  onComplete,
  onNextLevel,
}: Level4ComparisonProps) {
  const [pickedCardId, setPickedCardId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    tone: 'teal' | 'warn';
    text: string;
  } | null>(null);
  const [shakeBox, setShakeBox] = useState<'competitor' | 'jobly' | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [burstKey, setBurstKey] = useState(0);

  const remainingItems = LEVEL_4_ITEMS.filter(
    (item) =>
      !selectedAdvantages.includes(item.id) &&
      !selectedCompetitors.includes(item.id)
  );

  const activeCard =
    remainingItems.find((item) => item.id === pickedCardId) ??
    remainingItems[0] ??
    null;

  const joblyObjects = LEVEL_4_ITEMS.filter((item) =>
    selectedAdvantages.includes(item.id)
  );
  const competitorObjects = LEVEL_4_ITEMS.filter((item) =>
    selectedCompetitors.includes(item.id)
  );

  const allPlaced =
    joblyObjects.length >= LEVEL_4_REQUIRED_PER_SIDE &&
    competitorObjects.length >= LEVEL_4_REQUIRED_PER_SIDE;

  const handleDropIntoBox = (target: 'competitor' | 'jobly') => {
    if (!activeCard) return;

    const correct =
      (target === 'jobly' && activeCard.isJobly) ||
      (target === 'competitor' && !activeCard.isJobly);

    if (!correct) {
      playSound('error', muted);
      setShakeBox(target);
      setFeedback({
        tone: 'warn',
        text:
          activeCard.rejectHint ??
          'ეს ფუნქცია მეორე ყუთს ეკუთვნის.',
      });
      window.setTimeout(() => setShakeBox(null), 280);
      return;
    }

    playSound('clue', muted);
    setBurstKey((k) => k + 1);
    setPickedCardId(null);

    if (target === 'jobly') {
      onAddAdvantage(activeCard.id);
      setPopLabel(`JOBLY · ${joblyObjects.length + 1}/3`);
    } else {
      onAddCompetitor(activeCard.id);
      setPopLabel(`კონკურენტები · ${competitorObjects.length + 1}/3`);
    }
    setPopKey((k) => k + 1);

    const nextRemaining = remainingItems.length - 1;
    setFeedback({
      tone: 'teal',
      text:
        nextRemaining === 0
          ? 'ორივე ყუთი შეივსო! დაადასტურე შედეგი.'
          : 'სწორია! გააგრძელე შემდეგი ბარათის განაწილება.',
    });
  };

  const handleConfirm = () => {
    if (!allPlaced) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'ჩასვი 3-3 ფუნქცია ორივე ყუთში.',
      });
      return;
    }
    playSound('levelup', muted);
    setBurstKey((k) => k + 1);
    setPopLabel(`+${config.xpReward} XP`);
    setPopKey((k) => k + 1);
    onComplete();
  };

  const pose = completed || allPlaced ? 'happy' : 'thoughtful';

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Character in Studio + Live Speech Bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose={pose}
          size="stage"
          speech={feedback ? feedback.text : config.thesis}
          speechTone={feedback ? feedback.tone : 'default'}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: Symmetric 3-vs-3 Two-Box Sorting Board (No Timer) */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup triggerKey={popKey} label={popLabel} tone="teal" />
        <ConfettiBurst
          triggerKey={burstKey}
          count={14}
          colors={['#0F766E', '#6D28D9', '#2DD4BF', '#FACC15']}
        />

        <div className="rounded-[22px] bg-[#FFFDF8] p-4 game-board sm:p-5">
          {/* Header */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-[#6D28D9]" aria-hidden="true" />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                ჩასვი 3-3 ფუნქცია შესაბამის ყუთში
              </h1>
            </div>
            <span className="rounded-full border-2 border-[#6D28D9]/40 bg-[#EDE9FE] px-3 py-0.5 text-xs font-extrabold tabular-nums text-[#6D28D9]">
              {LEVEL_4_ITEMS.length - remainingItems.length}/
              {LEVEL_4_ITEMS.length}
            </span>
          </div>

          {/* Remaining Card Tray */}
          {remainingItems.length > 0 ? (
            <div className="mb-4 rounded-[14px] border-2 border-[#CBD5E1] bg-[#F4F6F8] p-3">
              <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-[#475569]">
                1. აირჩიე ბარათი · 2. დააჭირე შესაბამის ყუთს
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {remainingItems.map((item) => {
                  const isActive = activeCard?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        playSound('click', muted);
                        setPickedCardId(item.id);
                      }}
                      className={`min-h-[48px] rounded-[12px] border-2 border-b-4 px-3 py-2 text-left text-xs font-extrabold leading-snug transition-all duration-150 active:translate-y-0.5 active:border-b-2 sm:text-[13px] ${
                        isActive
                          ? 'border-[#6D28D9] bg-[#EDE9FE] text-[#0F172A] ring-2 ring-[#6D28D9]/30'
                          : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#6D28D9]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mb-4 rounded-[14px] border-2 border-[#0B5A54] bg-[#CCFBF1] px-4 py-2.5 text-center text-sm font-extrabold text-[#0F172A]">
              ყველა 6 ფუნქცია ზუსტად გადანაწილდა!
            </div>
          )}

          {/* Two Equal Interactive Drop Boxes (3-3) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Competitor Box */}
            <button
              type="button"
              disabled={!activeCard}
              onClick={() => handleDropIntoBox('competitor')}
              className={`flex flex-col rounded-[16px] border-2 border-b-4 p-3.5 text-left transition-all duration-150 ${
                shakeBox === 'competitor' ? 'animate-jobly-shake' : ''
              } ${
                activeCard
                  ? 'border-[#C2410C] bg-[#FFF7ED] hover:-translate-y-0.5 hover:bg-[#FFEDD5]'
                  : 'border-[#CBD5E1] bg-[#F4F6F8] cursor-default'
              }`}
            >
              <div className="mb-2 flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                <span>ტრადიციული დაფები</span>
                <span className="tabular-nums">
                  {competitorObjects.length}/{LEVEL_4_REQUIRED_PER_SIDE}
                </span>
              </div>

              <div className="w-full space-y-1.5">
                {Array.from({ length: LEVEL_4_REQUIRED_PER_SIDE }).map(
                  (_, idx) => {
                    const obj = competitorObjects[idx];
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between rounded-[8px] border px-2.5 py-2 text-xs font-extrabold ${
                          obj
                            ? 'border-[#9A3412] bg-[#EA580C] text-white animate-jobly-stamp'
                            : 'border-dashed border-[#EA580C]/50 bg-white/80 text-[#64748B]'
                        }`}
                      >
                        <span>{obj ? obj.label : `ფუნქცია ${idx + 1}`}</span>
                        {obj && (
                          <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        )}
                      </div>
                    );
                  }
                )}
              </div>

              {activeCard && (
                <div className="mt-2.5 w-full text-center text-[11px] font-extrabold text-[#C2410C]">
                  + ჩასვი „{activeCard.label}“ აქ
                </div>
              )}
            </button>

            {/* JOBLY Box */}
            <button
              type="button"
              disabled={!activeCard}
              onClick={() => handleDropIntoBox('jobly')}
              className={`flex flex-col rounded-[16px] border-2 border-b-4 p-3.5 text-left transition-all duration-150 ${
                shakeBox === 'jobly' ? 'animate-jobly-shake' : ''
              } ${
                activeCard
                  ? 'border-[#0F766E] bg-[#F0FDFA] hover:-translate-y-0.5 hover:bg-[#CCFBF1]/80'
                  : 'border-[#0B5A54] bg-[#CCFBF1]/55 cursor-default'
              }`}
            >
              <div className="mb-2 flex w-full items-center justify-between text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
                <span>JOBLY უპირატესობა</span>
                <span className="tabular-nums">
                  {joblyObjects.length}/{LEVEL_4_REQUIRED_PER_SIDE}
                </span>
              </div>

              <div className="w-full space-y-1.5">
                {Array.from({ length: LEVEL_4_REQUIRED_PER_SIDE }).map(
                  (_, idx) => {
                    const obj = joblyObjects[idx];
                    return (
                      <div
                        key={idx}
                        className={`flex items-center justify-between rounded-[8px] border px-2.5 py-2 text-xs font-extrabold ${
                          obj
                            ? 'border-[#0B5A54] bg-[#0F766E] text-white animate-jobly-stamp'
                            : 'border-dashed border-[#0F766E]/50 bg-white/80 text-[#64748B]'
                        }`}
                      >
                        <span>{obj ? obj.label : `უპირატესობა ${idx + 1}`}</span>
                        {obj && (
                          <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                        )}
                      </div>
                    );
                  }
                )}
              </div>

              {activeCard && (
                <div className="mt-2.5 w-full text-center text-[11px] font-extrabold text-[#0F766E]">
                  + ჩასვი „{activeCard.label}“ აქ
                </div>
              )}
            </button>
          </div>

          {/* Action Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯილდო: +{config.xpReward} XP · ლეველი 5
            </span>

            {completed ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>ლეველი 5-ზე გადასვლა</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirm}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  allPlaced ? 'game-btn-teal' : 'game-btn-surface opacity-85'
                }`}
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
