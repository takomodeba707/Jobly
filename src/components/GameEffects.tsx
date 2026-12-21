import type { CSSProperties } from 'react';

interface BurstProps {
  triggerKey: number;
  colors?: string[];
  count?: number;
}

const DEFAULT_COLORS = [
  '#0F766E',
  '#0D9488',
  '#CCFBF1',
  '#6D28D9',
  '#EA580C',
  '#FACC15',
];

export function ConfettiBurst({
  triggerKey,
  colors = DEFAULT_COLORS,
  count = 18,
}: BurstProps) {
  if (triggerKey <= 0) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const angle = (idx / count) * 360;
        const spreadX = Math.round(Math.cos((angle * Math.PI) / 180) * (50 + (idx % 3) * 38));
        const leftPct = 44 + ((idx * 17) % 14);
        const color = colors[idx % colors.length];
        const size = idx % 2 === 0 ? 9 : 7;
        const style = {
          left: `${leftPct}%`,
          top: '36%',
          width: `${size}px`,
          height: `${idx % 3 === 0 ? size : size * 0.6}px`,
          backgroundColor: color,
          borderRadius: idx % 3 === 0 ? '999px' : '2px',
          '--tx': `${spreadX}px`,
          '--rot': `${(idx % 2 === 0 ? 1 : -1) * (240 + (idx % 4) * 90)}deg`,
          '--dur': `${680 + (idx % 5) * 95}ms`,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={style}
            className="absolute animate-jobly-confetti"
          />
        );
      })}
    </div>
  );
}

interface FloatingBadgeProps {
  triggerKey: number;
  label: string;
  tone?: 'teal' | 'purple' | 'orange';
}

const TONE_MAP = {
  teal: 'bg-[#0F766E] text-white border-[#0B5A54]',
  purple: 'bg-[#6D28D9] text-white border-[#4C1D95]',
  orange: 'bg-[#EA580C] text-white border-[#9A3412]',
};

export function FloatingXpPopup({
  triggerKey,
  label,
  tone = 'teal',
}: FloatingBadgeProps) {
  if (triggerKey <= 0) return null;

  return (
    <div
      key={triggerKey}
      aria-hidden="true"
      className={`pointer-events-none absolute top-4 left-1/2 z-40 rounded-full border-2 px-3.5 py-1 text-sm font-extrabold tracking-tight shadow-lg animate-jobly-xp ${TONE_MAP[tone]}`}
    >
      {label}
    </div>
  );
}
