import { useState } from 'react';
import {
  ArrowRight,
  Lock,
  Minus,
  Plus,
  Scale,
  TrendingUp,
} from 'lucide-react';
import {
  LEVEL_6_EXPENSES,
  LEVEL_6_MAX_REVENUE,
  LEVEL_6_MILESTONES,
  LEVEL_6_REVENUE_LABEL,
  type LevelConfig,
} from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level6BalanceProps {
  config: LevelConfig;
  revenueWeight: number;
  expenseWeights: Record<string, number>;
  completed: boolean;
  muted: boolean;
  onChangeRevenue: (weight: number) => void;
  onChangeExpense: (expenseId: string, weight: number) => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level6Balance({
  config,
  revenueWeight,
  expenseWeights,
  completed,
  muted,
  onChangeRevenue,
  onChangeExpense,
  onComplete,
  onNextLevel,
}: Level6BalanceProps) {
  const [feedback, setFeedback] = useState<{
    tone: 'teal' | 'warn';
    text: string;
  } | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [burstKey, setBurstKey] = useState(0);

  const totalExpense = LEVEL_6_EXPENSES.reduce(
    (sum, item) => sum + (expenseWeights[item.id] ?? item.initialWeight),
    0
  );

  const activeUsers =
    revenueWeight > 0 ? LEVEL_6_MILESTONES[revenueWeight - 1] : 0;
  const diff = revenueWeight - totalExpense;
  const isPositive = diff > 0;
  const tiltDeg = Math.max(-12, Math.min(12, diff * 3.5));

  const setRevenueLevel = (next: number) => {
    const clamped = Math.max(0, Math.min(LEVEL_6_MAX_REVENUE, next));
    if (clamped === revenueWeight) return;
    playSound(clamped > revenueWeight ? 'clue' : 'click', muted);
    onChangeRevenue(clamped);
    const nextUsers = clamped > 0 ? LEVEL_6_MILESTONES[clamped - 1] : 0;
    const nextDiff = clamped - totalExpense;
    setPopLabel(`+${nextUsers} მომხმარებელი`);
    setPopKey((k) => k + 1);
    setFeedback({
      tone: nextDiff > 0 ? 'teal' : 'warn',
      text:
        nextDiff > 0
          ? `+${nextUsers} მომხმარებელი · შემოსავალი ხარჯებს გადაწონის!`
          : `+${nextUsers} მომხმარებელი · დაამატე ბურთულა ბალანსისთვის.`,
    });
  };

  const handleExpenseStep = (id: string, delta: number) => {
    const current = expenseWeights[id] ?? 1;
    const next = Math.max(0, Math.min(2, current + delta));
    if (next === current) return;
    playSound('click', muted);
    onChangeExpense(id, next);
    const nextTotal = totalExpense - current + next;
    const nextDiff = revenueWeight - nextTotal;
    setFeedback({
      tone: nextDiff > 0 ? 'teal' : 'warn',
      text:
        nextDiff > 0
          ? 'ხარჯები კონტროლშია! ჩაკეტე ბალანსი.'
          : 'სასწორი ჯერ ხარჯების მხარეს იხრება.',
    });
  };

  const handleLock = () => {
    if (!isPositive) {
      playSound('error', muted);
      setFeedback({
        tone: 'warn',
        text: 'დაამატე მომხმარებელთა ბურთულები, რომ სასწორი გადაიხაროს.',
      });
      return;
    }
    playSound('levelup', muted);
    setBurstKey((k) => k + 1);
    setPopLabel(`+${config.xpReward} XP`);
    setPopKey((k) => k + 1);
    onComplete();
  };

  const pose = completed || isPositive ? 'happy' : 'thoughtful';

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Character in Studio + Speech Bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose={pose}
          size="stage"
          speech={feedback ? feedback.text : config.thesis}
          speechTone={feedback ? feedback.tone : isPositive ? 'teal' : 'default'}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: Animated Seesaw Balance Scale with User Milestones */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup triggerKey={popKey} label={popLabel} tone="teal" />
        <ConfettiBurst
          triggerKey={burstKey}
          count={16}
          colors={['#0F766E', '#2DD4BF', '#FACC15', '#6D28D9']}
        />

        <div className="rounded-[22px] bg-[#FFFDF8] p-4 game-board sm:p-5">
          {/* Header */}
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <Scale className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                შემოსავლისა და ხარჯების სასწორი
              </h1>
            </div>

            <span
              className={`rounded-full border-2 px-3 py-0.5 text-xs font-extrabold ${
                isPositive
                  ? 'border-[#0B5A54] bg-[#CCFBF1] text-[#0F766E]'
                  : diff === 0
                    ? 'border-[#94A3B8] bg-[#F4F6F8] text-[#475569]'
                    : 'border-[#C2410C] bg-[#FFEDD5] text-[#C2410C]'
              }`}
            >
              {isPositive
                ? 'დადებითი ბალანსი'
                : diff === 0
                  ? 'ნეიტრალური'
                  : 'ხარჯი ჭარბობს'}
            </span>
          </div>

          {/* Physical Animated Balance Scale Visual */}
          <div className="relative mx-auto mb-4 flex h-36 w-full max-w-lg flex-col items-center justify-end overflow-hidden rounded-[16px] border-2 border-[#CBD5E1] bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0]/60 px-4 pt-4">
            <div
              className="relative z-10 flex w-full max-w-sm items-end justify-between transition-transform duration-500 ease-out"
              style={{ transform: `rotate(${tiltDeg}deg)` }}
            >
              {/* Left Pan: Expenses */}
              <div className="flex flex-col items-center">
                <div className="mb-1 flex min-h-[28px] items-end gap-1">
                  {Array.from({ length: Math.min(totalExpense, 6) }).map((_, i) => (
                    <span
                      key={i}
                      className="h-5 w-4 rounded-[4px] border-2 border-[#9A3412] bg-[#EA580C] shadow-sm animate-jobly-pop"
                    />
                  ))}
                </div>
                <div className="rounded-b-[14px] border-2 border-[#0F172A] bg-[#FFEDD5] px-3 py-1 text-[11px] font-extrabold text-[#C2410C]">
                  ხარჯები
                </div>
              </div>

              {/* Right Pan: Revenue (User Milestones) */}
              <div className="flex flex-col items-center">
                <div className="mb-1 flex min-h-[28px] items-end gap-1">
                  {LEVEL_6_MILESTONES.slice(0, revenueWeight).map((count) => (
                    <span
                      key={count}
                      className="flex h-6 min-w-[26px] items-center justify-center rounded-full border-2 border-[#0B5A54] bg-[#2DD4BF] px-1 text-[9px] font-extrabold tabular-nums text-[#0F172A] shadow-sm animate-jobly-pop"
                    >
                      +{count}
                    </span>
                  ))}
                </div>
                <div className="rounded-b-[14px] border-2 border-[#0F172A] bg-[#CCFBF1] px-3 py-1 text-[11px] font-extrabold text-[#0F766E]">
                  +{activeUsers} მომხმ.
                </div>
              </div>

              {/* Crossbar */}
              <div
                className="pointer-events-none absolute right-2 left-2 -bottom-2.5 h-3 rounded-full border-2 border-[#0F172A] bg-[#475569]"
                aria-hidden="true"
              />
            </div>

            {/* Fulcrum Triangle */}
            <div
              className="mt-1 h-0 w-0 border-r-[22px] border-b-[32px] border-l-[22px] border-r-transparent border-b-[#0F172A] border-l-transparent"
              aria-hidden="true"
            />
            <div
              className="h-3 w-36 rounded-t-[6px] bg-[#0F172A]"
              aria-hidden="true"
            />
          </div>

          {/* Controls Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[0.85fr_1.15fr]">
            {/* Expenses Side */}
            <div className="rounded-[16px] border-2 border-[#EA580C]/45 bg-[#FFF7ED] p-3.5">
              <div className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[#C2410C]">
                ძირითადი ხარჯები
              </div>
              <div className="space-y-2">
                {LEVEL_6_EXPENSES.map((exp) => {
                  const val = expenseWeights[exp.id] ?? exp.initialWeight;
                  return (
                    <div
                      key={exp.id}
                      className="flex items-center justify-between gap-2 rounded-[10px] border border-[#FDBA74] bg-white px-2.5 py-2"
                    >
                      <span className="text-xs font-extrabold text-[#0F172A]">
                        {exp.label}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleExpenseStep(exp.id, -1)}
                          disabled={val <= 0}
                          aria-label={`${exp.label} შემცირება`}
                          className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[#CBD5E1] bg-[#F4F6F8] text-[#0F172A] hover:border-[#C2410C] disabled:opacity-40"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <div className="flex w-7 justify-center gap-0.5">
                          {Array.from({ length: 2 }).map((_, dot) => (
                            <span
                              key={dot}
                              className={`h-2.5 w-2.5 rounded-full ${
                                dot < val ? 'bg-[#EA580C]' : 'bg-[#E2E8F0]'
                              }`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleExpenseStep(exp.id, 1)}
                          disabled={val >= 2}
                          aria-label={`${exp.label} გაზრდა`}
                          className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-[#CBD5E1] bg-[#F4F6F8] text-[#0F172A] hover:border-[#C2410C] disabled:opacity-40"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Growth Balls Side */}
            <div className="flex flex-col justify-between rounded-[16px] border-2 border-[#0F766E] bg-[#F0FDFA] p-3.5">
              <div>
                <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#0F766E]">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />
                  <span>შემოსავლის წყარო</span>
                </div>
                <p className="mb-2 text-xs font-extrabold leading-snug text-[#0F172A] sm:text-sm">
                  {LEVEL_6_REVENUE_LABEL}
                </p>
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#0F766E]/40 bg-white px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-[#0F766E]">
                  <span>აქტიური დონე: +{activeUsers} მომხმარებელი</span>
                </div>
              </div>

              {/* 6 Labeled Clickable User Growth Balls (+50 -> +100 -> +200 -> +500 -> +700 -> +1000) */}
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {LEVEL_6_MILESTONES.map((count, idx) => {
                  const active = idx < revenueWeight;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setRevenueLevel(idx + 1)}
                      className={`flex flex-col items-center justify-center rounded-[12px] border-2 py-2 text-center transition-all duration-150 active:scale-95 ${
                        active
                          ? 'border-[#0B5A54] bg-[#2DD4BF] text-[#0F172A] shadow-sm'
                          : 'border-[#CBD5E1] bg-white text-[#475569] hover:border-[#0F766E]'
                      }`}
                    >
                      <span className="text-[11px] font-extrabold tabular-nums leading-none">
                        +{count}
                      </span>
                      <span className="mt-1 text-[9px] font-bold leading-none opacity-80">
                        მომხმ.
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setRevenueLevel(revenueWeight - 1)}
                  disabled={revenueWeight <= 0}
                  aria-label="ბურთულის მოხსნა"
                  className="inline-flex h-9 items-center gap-1 rounded-[10px] border-2 border-[#CBD5E1] bg-white px-3 text-xs font-extrabold text-[#0F172A] hover:border-[#0F766E] disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>მოხსნა</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRevenueLevel(revenueWeight + 1)}
                  disabled={revenueWeight >= LEVEL_6_MAX_REVENUE}
                  aria-label="ბურთულის დამატება"
                  className="inline-flex h-9 items-center gap-1 rounded-[10px] border-2 border-[#0B5A54] bg-[#0F766E] px-3 text-xs font-extrabold text-white hover:bg-[#0D9488] disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>დამატება</span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯილდო: +{config.xpReward} XP · ლეველი 7
            </span>

            {completed ? (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>ლეველი 7-ზე გადასვლა</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLock}
                className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isPositive ? 'game-btn-teal' : 'game-btn-surface opacity-85'
                }`}
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>ბალანსის ჩაკეტვა</span>
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
