import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Megaphone,
  Minus,
  Plus,
  Wallet,
} from 'lucide-react';
import {
  LEVEL_5_BUDGET_STEP,
  LEVEL_5_BUDGET_TOTAL,
  LEVEL_5_CHANNELS,
  LEVEL_5_MIN_CHANNELS,
  LEVEL_5_USER_GOAL,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level5ChannelsProps {
  config: LevelConfig;
  selectedChannels: string[];
  budget: Record<string, number>;
  completed: boolean;
  muted: boolean;
  onToggleChannel: (channelId: string) => void;
  onChangeBudget: (channelId: string, amount: number) => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level5Channels({
  config,
  selectedChannels,
  budget,
  completed,
  muted,
  onToggleChannel,
  onChangeBudget,
  onComplete,
  onNextLevel,
}: Level5ChannelsProps) {
  const [feedback, setFeedback] = useState<{
    tone: 'teal' | 'warn';
    text: string;
  } | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [burstKey, setBurstKey] = useState(0);

  const allocatedTotal = LEVEL_5_CHANNELS.reduce(
    (sum, ch) => sum + (budget[ch.id] ?? 0),
    0
  );
  const remainingBudget = LEVEL_5_BUDGET_TOTAL - allocatedTotal;
  const activeCount = LEVEL_5_CHANNELS.filter(
    (ch) => (budget[ch.id] ?? 0) > 0 || selectedChannels.includes(ch.id)
  ).length;
  const userProgress = Math.min(
    LEVEL_5_USER_GOAL,
    Math.round((allocatedTotal / LEVEL_5_BUDGET_TOTAL) * LEVEL_5_USER_GOAL)
  );

  const handleToggle = (channelId: string) => {
    const isActive = (budget[channelId] ?? 0) > 0 || selectedChannels.includes(channelId);
    playSound(!isActive ? 'clue' : 'click', muted);
    onToggleChannel(channelId);

    if (!isActive && remainingBudget >= LEVEL_5_BUDGET_STEP && (budget[channelId] ?? 0) === 0) {
      onChangeBudget(channelId, LEVEL_5_BUDGET_STEP);
    }

    setFeedback({
      tone: 'teal',
      text: `აირჩიე მინიმუმ ${LEVEL_5_MIN_CHANNELS} ფასიანი არხი და გაანაწილე 10 000 ₾.`,
    });
  };

  const handleStep = (channelId: string, delta: number) => {
    const current = budget[channelId] ?? 0;
    if (delta > 0 && remainingBudget < delta) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'ბიუჯეტი 10 000 ₾ უკვე სრულად განაწილდა.',
      });
      return;
    }
    const next = Math.max(0, Math.min(LEVEL_5_BUDGET_TOTAL, current + delta));
    if (next === current) return;
    playSound('click', muted);
    onChangeBudget(channelId, next);
  };

  const handleConfirm = () => {
    if (activeCount < LEVEL_5_MIN_CHANNELS) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: `ჩართე მინიმუმ ${LEVEL_5_MIN_CHANNELS} ფასიანი მარკეტინგული არხი.`,
      });
      return;
    }
    if (allocatedTotal !== LEVEL_5_BUDGET_TOTAL) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: `გაანაწილე ზუსტად 10 000 ₾ (დარჩა ${remainingBudget.toLocaleString('ka-GE')} ₾).`,
      });
      return;
    }
    playSound('levelup', muted);
    setBurstKey((k) => k + 1);
    setPopLabel(`+${config.xpReward} XP`);
    setPopKey((k) => k + 1);
    onComplete();
  };

  const pose = completed ? 'happy' : 'calm';

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Calm Character in Studio + Live Speech Bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose={pose}
          size="stage"
          floating
          speech={feedback ? feedback.text : config.thesis}
          speechTone={feedback ? feedback.tone : 'teal'}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: Paid Marketing Channels & 10 000 ₾ Budget (No Timer) */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup triggerKey={popKey} label={popLabel} tone="teal" />
        <ConfettiBurst
          triggerKey={burstKey}
          count={18}
          colors={['#0F766E', '#6D28D9', '#2DD4BF', '#FACC15']}
        />

        <div className="rounded-[22px] bg-[#FFFDF8] p-4 game-board sm:p-5">
          {/* Header */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                პირველი 100 მომხმარებელი · ფასიანი არხები
              </h1>
            </div>
            <span className="rounded-full border-2 border-[#0F766E]/40 bg-[#F0FDFA] px-2.5 py-0.5 text-xs font-extrabold tabular-nums text-[#0F766E]">
              {activeCount}/{LEVEL_5_CHANNELS.length} არხი
            </span>
          </div>

          {/* Progress Meters Row */}
          <div className="mb-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-[12px] border-2 border-[#0F766E]/40 bg-[#F0FDFA] p-2.5">
              <div className="mb-1 flex items-center justify-between text-xs font-extrabold text-[#0F172A]">
                <span>სამიზნე მომხმარებლები</span>
                <span className="tabular-nums text-[#0F766E]">
                  {userProgress}/{LEVEL_5_USER_GOAL}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full border border-[#0F766E]/40 bg-white">
                <div
                  className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                  style={{ width: `${(userProgress / LEVEL_5_USER_GOAL) * 100}%` }}
                />
              </div>
            </div>

            <div className="rounded-[12px] border-2 border-[#6D28D9]/40 bg-[#F5F3FF] p-2.5">
              <div className="mb-1 flex items-center justify-between text-xs font-extrabold text-[#0F172A]">
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3.5 w-3.5 text-[#6D28D9]" aria-hidden="true" />
                  ბიუჯეტი
                </span>
                <span
                  className={`tabular-nums ${
                    remainingBudget === 0 ? 'text-[#0F766E]' : 'text-[#6D28D9]'
                  }`}
                >
                  {allocatedTotal.toLocaleString('ka-GE')} / 10 000 ₾
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full border border-[#6D28D9]/40 bg-white">
                <div
                  className={`h-full rounded-full transition-all duration-200 ${
                    remainingBudget === 0 ? 'bg-[#0F766E]' : 'bg-[#6D28D9]'
                  }`}
                  style={{
                    width: `${(allocatedTotal / LEVEL_5_BUDGET_TOTAL) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* 5 Real Paid Marketing Channels */}
          <div className="flex flex-col gap-2">
            {LEVEL_5_CHANNELS.map((ch) => {
              const amount = budget[ch.id] ?? 0;
              const active = amount > 0 || selectedChannels.includes(ch.id);

              return (
                <div
                  key={ch.id}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-[12px] border-2 border-b-4 px-3 py-2 transition-all duration-150 sm:flex-nowrap ${
                    active
                      ? 'border-[#0B5A54] bg-[#CCFBF1]/60'
                      : 'border-[#CBD5E1] bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(ch.id)}
                    className="flex flex-1 items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-[7px] border-2 ${
                        active
                          ? 'border-[#0B5A54] bg-[#0F766E] text-white'
                          : 'border-[#94A3B8] bg-[#F4F6F8] text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-xs font-extrabold leading-tight text-[#0F172A] sm:text-sm">
                        {ch.label}
                      </div>
                      <div className="text-[11px] font-semibold text-[#475569]">
                        {ch.hint}
                      </div>
                    </div>
                  </button>

                  {/* Symbolic Budget Stepper */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleStep(ch.id, -LEVEL_5_BUDGET_STEP)}
                      disabled={amount <= 0}
                      aria-label={`${ch.label} ბიუჯეტის შემცირება`}
                      className="flex h-8 w-8 items-center justify-center rounded-[8px] border-2 border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#0F766E] disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <span className="min-w-[70px] text-center text-xs font-extrabold tabular-nums text-[#0F172A]">
                      {amount.toLocaleString('ka-GE')} ₾
                    </span>

                    <button
                      type="button"
                      onClick={() => handleStep(ch.id, LEVEL_5_BUDGET_STEP)}
                      disabled={remainingBudget <= 0}
                      aria-label={`${ch.label} ბიუჯეტის გაზრდა`}
                      className="flex h-8 w-8 items-center justify-center rounded-[8px] border-2 border-[#0F766E] bg-[#0F766E] text-white hover:bg-[#0D9488] disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯილდო: +{config.xpReward} XP · ლეველი 6
            </span>

            {completed ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>ლეველი 6-ზე გადასვლა</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirm}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  allocatedTotal === LEVEL_5_BUDGET_TOTAL &&
                  activeCount >= LEVEL_5_MIN_CHANNELS
                    ? 'game-btn-teal'
                    : 'game-btn-surface opacity-85'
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
