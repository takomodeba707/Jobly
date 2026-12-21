import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ShieldCheck,
  SlidersHorizontal,
  TriangleAlert,
} from 'lucide-react';
import { LEVEL_3_OBSTACLES, type LevelConfig } from '../../config/levels';
import { playSound } from '../../utils/sound';
import { CharacterSlot } from '../AssetSlot';
import { ConfettiBurst, FloatingXpPopup } from '../GameEffects';

interface Level3FiltersProps {
  config: LevelConfig;
  activeFilters: string[];
  completed: boolean;
  muted: boolean;
  onActivateFilter: (filterId: string) => void;
  onResetFilters: () => void;
  onComplete: () => void;
  onNextLevel: () => void;
}

export function Level3Filters({
  config,
  activeFilters,
  completed,
  muted,
  onActivateFilter,
  onResetFilters,
  onComplete,
  onNextLevel,
}: Level3FiltersProps) {
  const [speech, setSpeech] = useState<string | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [popLabel, setPopLabel] = useState('');
  const [burstKey, setBurstKey] = useState(0);
  const completeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
    };
  }, []);

  const clearedCount = activeFilters.length;
  const totalCount = LEVEL_3_OBSTACLES.length;

  const handleToggleFilter = (id: string) => {
    const pair = LEVEL_3_OBSTACLES.find((item) => item.id === id);
    if (!pair) return;

    if (activeFilters.includes(id)) {
      playSound('click', muted);
      return;
    }

    playSound('clue', muted);
    onActivateFilter(id);
    setBurstKey((k) => k + 1);
    const nextCount = clearedCount + 1;
    setPopLabel(`${nextCount}/${totalCount} დაბრკოლება მოიხსნა!`);
    setPopKey((k) => k + 1);
    setSpeech(pair.clearedText);

    if (nextCount >= totalCount && !completed) {
      if (completeTimerRef.current !== null) {
        window.clearTimeout(completeTimerRef.current);
      }
      completeTimerRef.current = window.setTimeout(() => {
        playSound('levelup', muted);
        onComplete();
      }, 420);
    }
  };

  return (
    <div className="relative grid w-full grid-cols-1 items-end gap-5 animate-jobly-enter lg:grid-cols-[0.72fr_1.48fr] lg:items-center lg:gap-7">
      {/* Left: Happy Character standing on campus with live speech bubble */}
      <aside className="flex flex-col items-center justify-end">
        <CharacterSlot
          pose="happy"
          size="stage"
          floating
          speech={speech ?? config.thesis}
          speechTone={clearedCount >= totalCount ? 'teal' : 'default'}
          speechLabel={`ლეველი ${config.id} · ${config.title}`}
        />
      </aside>

      {/* Right: 3-Obstacle Gate Track + 3 Filter-Toggle Switches */}
      <section className="relative flex flex-col gap-4">
        <FloatingXpPopup triggerKey={popKey} label={popLabel} tone="teal" />
        <ConfettiBurst
          triggerKey={burstKey}
          count={14}
          colors={['#0F766E', '#2DD4BF', '#FACC15', '#6D28D9']}
        />

        <div className="rounded-[22px] bg-[#FFFDF8] p-4 game-board sm:p-5">
          {/* Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#CBD5E1] pb-2.5">
            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-5 w-5 text-[#0F766E]"
                aria-hidden="true"
              />
              <h1 className="text-base font-extrabold text-[#0F172A] sm:text-lg">
                გახსენი გზა 3 ფილტრით
              </h1>
            </div>

            <span className="rounded-full border-2 border-[#0F766E]/40 bg-[#F0FDFA] px-3 py-0.5 text-xs font-extrabold tabular-nums text-[#0F766E]">
              {clearedCount}/{totalCount} გავლილია
            </span>
          </div>

          {/* 3 Obstacles on the path */}
          <div className="relative mb-5">
            {/* Path line connecting the 3 gates */}
            <div
              className="pointer-events-none absolute top-1/2 right-8 left-8 hidden h-2 -translate-y-1/2 rounded-full bg-[#E2E8F0] sm:block"
              aria-hidden="true"
            >
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                style={{ width: `${(clearedCount / totalCount) * 100}%` }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {LEVEL_3_OBSTACLES.map((item, idx) => {
                const cleared = activeFilters.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`flex min-h-[116px] flex-col items-center justify-center rounded-[16px] border-2 border-b-4 p-3.5 text-center transition-all duration-200 ${
                      cleared
                        ? 'border-[#0B5A54] bg-[#CCFBF1] text-[#0F172A] animate-jobly-stamp'
                        : 'border-[#C2410C] bg-[#FFEDD5] text-[#0F172A]'
                    }`}
                  >
                    <div
                      className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                        cleared
                          ? 'border-[#0B5A54] bg-[#0F766E] text-white'
                          : 'border-[#C2410C] bg-[#EA580C] text-white'
                      }`}
                    >
                      {cleared ? (
                        <Check className="h-5 w-5 stroke-[3]" aria-hidden="true" />
                      ) : (
                        <TriangleAlert className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>

                    <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#475569]">
                      დაბრკოლება {idx + 1}
                    </div>
                    <div className="mt-0.5 text-xs font-extrabold leading-snug text-[#0F172A] sm:text-[13px]">
                      {item.obstacleTitle}
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-[#475569]">
                      {cleared ? 'გახსნილია' : item.obstacleSub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3 Filter-Toggle Switches */}
          <div className="rounded-[16px] border-2 border-[#CBD5E1] bg-[#F4F6F8]/90 p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0F172A]">
                <ShieldCheck className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <span>Jobly ფილტრ-გადამრთველები</span>
              </div>
              <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
                {clearedCount}/{totalCount}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {LEVEL_3_OBSTACLES.map((item) => {
                const isOn = activeFilters.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    onClick={() => handleToggleFilter(item.id)}
                    className={`flex min-h-[76px] flex-col justify-between gap-2 rounded-[14px] border-2 border-b-4 p-3 text-left transition-all duration-150 active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                      isOn
                        ? 'border-[#0B5A54] bg-[#0F766E] text-white'
                        : 'border-[#0F172A]/20 bg-white text-[#0F172A] hover:-translate-y-0.5 hover:border-[#0F766E]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-xs font-extrabold leading-tight sm:text-[13px]">
                        {item.filterLabel}
                      </span>

                      {/* Tactile physical toggle switch track */}
                      <span
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 p-0.5 transition-colors duration-150 ${
                          isOn
                            ? 'border-white/70 bg-[#2DD4BF]'
                            : 'border-[#94A3B8] bg-[#E2E8F0]'
                        }`}
                        aria-hidden="true"
                      >
                        <span
                          className={`h-4 w-4 rounded-full bg-white shadow transition-transform duration-150 ${
                            isOn ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-semibold leading-snug ${
                        isOn ? 'text-[#CCFBF1]' : 'text-[#475569]'
                      }`}
                    >
                      {item.filterSub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-extrabold tabular-nums text-[#0F766E]">
              ჯილდო: +{config.xpReward} XP · ლეველი 4
            </span>

            {completed && (
              <button
                type="button"
                onClick={onNextLevel}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-6 py-2.5 text-sm font-extrabold game-btn-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <span>ლეველი 4-ზე გადასვლა</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
