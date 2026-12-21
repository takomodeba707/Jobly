import { useEffect, useState } from 'react';
import { RotateCcw, Timer } from 'lucide-react';

interface LevelTimerBarProps {
  totalSeconds: number;
  paused: boolean;
  resetSignal?: number;
  onTimeout?: () => void;
  onRetry?: () => void;
}

export function LevelTimerBar({
  totalSeconds,
  paused,
  resetSignal = 0,
  onTimeout,
  onRetry,
}: LevelTimerBarProps) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setRemaining(totalSeconds);
    setExpired(false);
  }, [totalSeconds, resetSignal]);

  useEffect(() => {
    if (paused || expired) return;
    if (remaining <= 0) {
      setExpired(true);
      onTimeout?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [remaining, paused, expired, onTimeout]);

  const pct = Math.max(0, Math.min(100, (remaining / totalSeconds) * 100));
  const urgent = remaining <= 5 && !paused;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex items-center gap-1.5 rounded-full border-2 px-2.5 py-0.5 text-xs font-extrabold tabular-nums transition-colors duration-200 ${
          expired
            ? 'border-[#C2410C] bg-[#FFEDD5] text-[#C2410C]'
            : urgent
              ? 'border-[#EA580C] bg-[#FFEDD5] text-[#C2410C]'
              : 'border-[#0F172A]/20 bg-[#F4F6F8] text-[#0F172A]'
        }`}
        aria-label={`დარჩენილი დრო: ${remaining} წამი`}
      >
        <Timer className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{expired ? 'დრო!' : `${remaining} წმ`}</span>
      </div>

      <div className="hidden h-2.5 w-16 overflow-hidden rounded-full border border-[#0F172A]/25 bg-[#E2E8F0] sm:block">
        <div
          className={`h-full transition-all duration-300 ${
            urgent || expired ? 'bg-[#EA580C]' : 'bg-[#0F766E]'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {expired && onRetry && (
        <button
          type="button"
          onClick={() => {
            setRemaining(totalSeconds);
            setExpired(false);
            onRetry();
          }}
          className="inline-flex h-7 items-center gap-1 rounded-full border-2 border-[#0F172A] bg-white px-2 text-[11px] font-extrabold text-[#0F172A] hover:bg-[#CCFBF1]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>თავიდან</span>
        </button>
      )}
    </div>
  );
}
