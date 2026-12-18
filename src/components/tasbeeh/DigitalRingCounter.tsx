import React from 'react';
import { Lock, RotateCcw, Unlock } from 'lucide-react';

interface DigitalRingCounterProps {
  dhikrLabel: string;
  currentCount: number;
  activeTarget: number | null;
  resetLocked: boolean;
  onIncrement: () => void;
  onToggleResetLock: () => void;
  onRequestReset: () => void;
}

export const DigitalRingCounter: React.FC<DigitalRingCounterProps> = ({
  dhikrLabel,
  currentCount,
  activeTarget,
  resetLocked,
  onIncrement,
  onToggleResetLock,
  onRequestReset,
}) => {
  const formattedDigits = String(currentCount).padStart(4, '0');

  return (
    <div className="flex flex-col items-center">
      {/* Ergonomic Ungli Wali Digital Finger-Ring Body */}
      <div className="relative flex w-full max-w-[290px] flex-col items-center rounded-[42px] border-2 border-gold/70 bg-brand px-6 py-7 text-on-brand shadow-sm">
        {/* Top Finger-Strap Arch Accent */}
        <div
          aria-hidden="true"
          className="mb-3 h-2 w-16 rounded-full bg-gold/40"
        />

        {/* Recessed Digital LCD Display */}
        <div className="w-full rounded-2xl border-2 border-gold/60 bg-inset px-4 py-3.5 text-center text-ink">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-muted tabular-nums">
            <span className="truncate">{dhikrLabel}</span>
            <span>
              {activeTarget !== null ? `/ ${activeTarget.toLocaleString()}` : 'Open'}
            </span>
          </div>
          <div className="mt-1 font-mono text-4xl font-bold tracking-wider text-ink tabular-nums">
            {formattedDigits}
          </div>
        </div>

        {/* Auxiliary Bezel Controls: Reset Lock + Bezel Reset */}
        <div className="mt-4 flex w-full items-center justify-between gap-3 px-2">
          <button
            type="button"
            onClick={onToggleResetLock}
            aria-pressed={resetLocked}
            aria-label={resetLocked ? 'Unlock reset button' : 'Lock reset button'}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              resetLocked
                ? 'border-gold bg-gold text-brand-deep'
                : 'border-gold/45 bg-brand-deep text-on-brand/90 hover:border-gold'
            }`}
          >
            {resetLocked ? (
              <Lock className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Unlock className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} aria-hidden="true" />
            )}
            <span>{resetLocked ? 'Reset Locked' : 'Lock Reset'}</span>
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            disabled={resetLocked || currentCount === 0}
            aria-label="Reset digital tally counter"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-gold/45 bg-brand-deep px-3 py-1.5 text-[11px] font-semibold text-on-brand transition-colors hover:border-gold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <RotateCcw className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* Large Central Ergonomic Thumb Tap Button */}
        <div className="mt-5 flex flex-col items-center">
          <button
            type="button"
            onClick={onIncrement}
            aria-label={`Tap finger counter for ${dhikrLabel}. Current count ${currentCount}`}
            className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-gold bg-inset text-brand-ink shadow-sm transition-transform duration-100 hover:bg-card active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold cursor-pointer select-none"
          >
            <span className="text-base font-bold tracking-tight">COUNT</span>
            <span className="mt-0.5 text-[11px] font-semibold text-muted">Tap Thumb</span>
          </button>
        </div>
      </div>
    </div>
  );
};
