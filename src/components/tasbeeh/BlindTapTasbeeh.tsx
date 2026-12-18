import React, { useRef, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

interface BlindTapTasbeehProps {
  dhikrLabel: string;
  dhikrArabic: string;
  currentCount: number;
  activeTarget: number | null;
  onIncrement: () => void;
}

export const BlindTapTasbeeh: React.FC<BlindTapTasbeehProps> = ({
  dhikrLabel,
  dhikrArabic,
  currentCount,
  activeTarget,
  onIncrement,
}) => {
  const [fullScreen, setFullScreen] = useState(false);
  const [ripple, setRipple] = useState<{ key: number; xPct: number; yPct: number } | null>(null);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const registerGestureCount = (clientX: number, clientY: number, rect: DOMRect) => {
    const xPct = Math.max(10, Math.min(90, ((clientX - rect.left) / Math.max(1, rect.width)) * 100));
    const yPct = Math.max(10, Math.min(90, ((clientY - rect.top) / Math.max(1, rect.height)) * 100));
    setRipple({ key: Date.now(), xPct, yPct });
    onIncrement();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = null;
    registerGestureCount(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect());
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      setRipple({ key: Date.now(), xPct: 50, yPct: 50 });
      onIncrement();
    }
  };

  const touchPad = (isExpanded: boolean) => (
    <div
      role="button"
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onKeyDown={handleKeyDown}
      aria-label={`Blind-tap and slide zone for ${dhikrLabel}. Tap or slide anywhere to count. Current count ${currentCount}.`}
      className={`relative flex flex-col items-center justify-center overflow-hidden select-none touch-none cursor-pointer focus-visible:outline-2 focus-visible:outline-gold ${
        isExpanded
          ? 'h-full w-full bg-brand px-6 text-on-brand'
          : 'min-h-[320px] w-full rounded-2xl border-2 border-gold/60 bg-brand px-6 py-8 text-on-brand'
      }`}
    >
      {ripple && (
        <span
          key={ripple.key}
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold/70 opacity-75 transition-transform duration-200"
          style={{ left: `${ripple.xPct}%`, top: `${ripple.yPct}%` }}
        />
      )}

      <p className="text-xs font-semibold tracking-wide text-gold">
        Blind-Tap &amp; Slide Sanctuary
      </p>
      <p lang="ar" dir="rtl" className="mt-2 font-arabic text-3xl text-on-brand">
        {dhikrArabic}
      </p>
      <p className="mt-1 text-sm font-bold text-on-brand/90">{dhikrLabel}</p>

      <div className="my-5 text-6xl font-bold tracking-tight text-on-brand tabular-nums">
        {currentCount.toLocaleString()}
      </div>

      <p className="text-xs font-semibold text-gold tabular-nums">
        {activeTarget !== null
          ? `Target: ${currentCount.toLocaleString()} / ${activeTarget.toLocaleString()}`
          : 'Open Count'}
      </p>

      <p className="mt-4 max-w-xs text-center text-xs leading-relaxed text-on-brand/80">
        Tap anywhere or slide your finger across this pad to count without looking.
      </p>
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted">
          Tap or slide anywhere in the green zone below.
        </span>
        <button
          type="button"
          onClick={() => setFullScreen(true)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} aria-hidden="true" />
          <span>Full Screen</span>
        </button>
      </div>

      {!fullScreen && touchPad(false)}

      {fullScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen Blind-Tap Tasbeeh"
          className="fixed inset-0 z-50 flex flex-col bg-brand"
        >
          <div className="flex items-center justify-between border-b border-gold/30 px-4 py-3">
            <span className="text-xs font-bold text-on-brand">
              Full-Screen Tasbeeh
            </span>
            <button
              type="button"
              onClick={() => setFullScreen(false)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-gold/60 bg-brand-deep px-4 py-2 text-xs font-bold text-on-brand hover:border-gold cursor-pointer"
            >
              <Minimize2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
              <span>Exit Full Screen</span>
            </button>
          </div>
          <div className="flex-1">{touchPad(true)}</div>
        </div>
      )}
    </div>
  );
};
