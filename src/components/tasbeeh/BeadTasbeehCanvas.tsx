import React, { useMemo, useRef, useState } from 'react';
import type { BeadStringSize } from '../../data/dhikrPresets';

interface BeadTasbeehCanvasProps {
  currentCount: number;
  activeTarget: number | null;
  beadStringSize: BeadStringSize;
  dhikrLabel: string;
  onSelectBeadStringSize: (size: BeadStringSize) => void;
  onAdvanceBead: () => void;
}

function getBeadRadius(baseRadius: number, isActive: boolean, isDivider: boolean): number {
  if (isActive) return baseRadius * 1.42;
  if (isDivider) return baseRadius * 1.35;
  return baseRadius;
}

function getBeadFill(isActive: boolean, isCounted: boolean, isDivider: boolean): string {
  if (isActive || isDivider) return 'url(#bead-gold)';
  if (isCounted) return 'url(#bead-emerald)';
  return 'url(#bead-ivory)';
}

export const BeadTasbeehCanvas: React.FC<BeadTasbeehCanvasProps> = ({
  currentCount,
  activeTarget,
  beadStringSize,
  dhikrLabel,
  onSelectBeadStringSize,
  onAdvanceBead,
}) => {
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const cycleIndex = currentCount % beadStringSize;
  const completedCycles = Math.floor(currentCount / beadStringSize);

  const beads = useMemo(() => {
    const cx = 160;
    const cy = 166;
    const radius = beadStringSize === 33 ? 116 : 124;
    const startAngle = -Math.PI / 2 + 0.14;
    const usableArc = Math.PI * 2 - 0.28;

    return Array.from({ length: beadStringSize }, (_, index) => {
      const angle = startAngle + (index / beadStringSize) * usableArc;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      const isDivider = beadStringSize === 99 && (index === 33 || index === 66);
      return { index, x, y, isDivider };
    });
  }, [beadStringSize]);

  const triggerAdvance = () => {
    setPulseKey((prev) => prev + 1);
    onAdvanceBead();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    // Both tap and swipe smoothly advance one bead without double-firing
    triggerAdvance();
    void e;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      triggerAdvance();
    }
  };

  const baseBeadRadius = beadStringSize === 33 ? 8.2 : 3.5;

  return (
    <div className="flex flex-col items-center">
      {/* 33 vs 99 Bead String Toggle */}
      <div className="mb-3 flex items-center justify-between gap-3 w-full max-w-sm">
        <span className="text-xs font-semibold text-muted">Tasbeeh String</span>
        <div
          role="group"
          aria-label="Bead count per string"
          className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-inset p-1"
        >
          {([33, 99] as BeadStringSize[]).map((size) => {
            const active = beadStringSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectBeadStringSize(size)}
                aria-pressed={active}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                  active
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {size} Beads
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Bead Circle */}
      <div
        role="button"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        aria-label={`Daane Wali Tasbeeh for ${dhikrLabel}. Tap or swipe anywhere on the beads to count. Current count ${currentCount}.`}
        className="relative flex w-full max-w-[330px] flex-col items-center justify-center rounded-2xl border border-line bg-inset p-3 select-none touch-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink"
      >
        <svg viewBox="0 0 320 330" className="h-auto w-full max-w-[300px]" aria-hidden="true">
          <defs>
            <radialGradient id="bead-emerald" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#268757" />
              <stop offset="55%" stopColor="#0f5132" />
              <stop offset="100%" stopColor="#072c1a" />
            </radialGradient>
            <radialGradient id="bead-ivory" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#efe8d5" />
              <stop offset="100%" stopColor="#cbbd9b" />
            </radialGradient>
            <radialGradient id="bead-gold" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#f5da7d" />
              <stop offset="55%" stopColor="#c59b27" />
              <stop offset="100%" stopColor="#7c5e0f" />
            </radialGradient>
          </defs>

          {/* Silk Cord */}
          <circle
            cx="160"
            cy="166"
            r={beadStringSize === 33 ? 116 : 124}
            fill="none"
            stroke="var(--jks-gold)"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />

          {/* Imam / Head Bead + Tassel at 12 o'clock */}
          <line x1="160" y1="8" x2="160" y2="30" stroke="var(--jks-gold)" strokeWidth="3" strokeLinecap="round" />
          <line x1="156" y1="12" x2="153" y2="24" stroke="var(--jks-brand-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="164" y1="12" x2="167" y2="24" stroke="var(--jks-brand-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="153" y="28" width="14" height="22" rx="7" fill="url(#bead-gold)" stroke="var(--jks-brand-deep)" strokeWidth="1.4" />

          {/* Individual Prayer Beads */}
          {beads.map((bead) => {
            const isCounted = bead.index < cycleIndex;
            const isActive = cycleIndex > 0 && bead.index === cycleIndex - 1;
            const radius = getBeadRadius(baseBeadRadius, isActive, bead.isDivider);
            const fill = getBeadFill(isActive, isCounted, bead.isDivider);

            return (
              <g key={bead.index}>
                {isActive && (
                  <circle
                    key={`ring-${pulseKey}`}
                    cx={bead.x}
                    cy={bead.y}
                    r={radius + 3.5}
                    fill="none"
                    stroke="var(--jks-gold)"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={bead.x}
                  cy={bead.y}
                  r={radius}
                  fill={fill}
                  stroke={isCounted || isActive ? '#0b3d25' : '#b7a987'}
                  strokeWidth={beadStringSize === 33 ? '0.9' : '0.45'}
                />
              </g>
            );
          })}
        </svg>

        {/* Crisp Center Readout Inside Bead Ring */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-3 text-center">
          <span className="text-[11px] font-semibold text-gold tabular-nums">
            Bead {cycleIndex} / {beadStringSize}
          </span>
          <span className="mt-0.5 text-4xl font-bold tracking-tight text-ink tabular-nums">
            {currentCount.toLocaleString()}
          </span>
          <span className="mt-1 text-xs font-semibold text-brand-ink tabular-nums">
            {activeTarget !== null ? `Target: ${activeTarget.toLocaleString()}` : 'Open Count'}
          </span>
          {completedCycles > 0 && (
            <span className="mt-1 text-[11px] font-medium text-muted tabular-nums">
              {completedCycles} {completedCycles === 1 ? 'round' : 'rounds'} completed
            </span>
          )}
          <span className="mt-2 text-[11px] font-medium text-muted">
            Tap or swipe bead ring
          </span>
        </div>
      </div>
    </div>
  );
};
