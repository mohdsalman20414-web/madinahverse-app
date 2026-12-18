import React, { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Clock, Moon, Sun, Timer } from 'lucide-react';
import type { PrayerLocation } from '../hooks/usePrayerSettings';
import {
  type AsrMethod,
  type PrayerOffsets,
  computeNamazCountdown,
  getTimeZoneOffsetHours,
} from '../utils/prayerTimes';

interface NamazCountdownMeterProps {
  location: PrayerLocation;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
  variant?: 'home' | 'prayer';
  onOpenPrayerTimes?: () => void;
}

export const NamazCountdownMeter: React.FC<NamazCountdownMeterProps> = ({
  location,
  asrMethod,
  offsets,
  variant = 'home',
  onOpenPrayerTimes,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const tzOffsetHours = location.timeZone
    ? getTimeZoneOffsetHours(location.timeZone, now)
    : location.manualTzOffset;

  const snapshot = useMemo(
    () =>
      computeNamazCountdown({
        now,
        lat: location.lat,
        lng: location.lng,
        timeZoneOffsetHours: tzOffsetHours,
        asrMethod,
        offsets,
      }),
    [now, location.lat, location.lng, tzOffsetHours, asrMethod, offsets],
  );

  const methodLabel = asrMethod === 'hanafi' ? 'Hanafi' : 'Standard';

  return (
    <section
      aria-labelledby={`namaz-countdown-heading-${variant}`}
      className="rounded-2xl border border-gold/55 bg-card p-5 sm:p-6"
    >
      {/* Header Row with Live Current Time beside/above Countdown */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
            <Timer className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wide text-gold">
              Live Namaz Countdown Meter · {methodLabel}
            </p>
            <h2
              id={`namaz-countdown-heading-${variant}`}
              className="mt-0.5 text-lg font-bold tracking-tight text-ink sm:text-xl"
            >
              Next Salah &amp; Prayer Window Tracker
            </h2>
            <p className="mt-0.5 text-xs font-medium text-muted">
              {location.label}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:justify-end">
          <div
            aria-label="Live current time"
            className="rounded-xl border border-gold/45 bg-inset px-3.5 py-2 text-start sm:text-end"
          >
            <div className="flex items-center gap-1.5 sm:justify-end">
              <Clock className="h-3 w-3 text-gold" strokeWidth={2.2} aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Live Time
              </span>
            </div>
            <div
              aria-live="off"
              className="mt-0.5 font-mono text-base font-extrabold tracking-tight text-brand-ink tabular-nums sm:text-lg"
            >
              {snapshot.locationClockFormatted}
            </div>
          </div>

          {variant === 'home' && onOpenPrayerTimes && (
            <button
              type="button"
              onClick={onOpenPrayerTimes}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
            >
              <Clock className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
              <span>Prayer Times &amp; Azan</span>
              <ChevronRight
                className="h-4 w-4 text-gold rtl:rotate-180"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>

      {/* Main Countdown & Window Progress Box */}
      <div className="mt-4 rounded-xl border border-line bg-inset p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-muted">
              Upcoming Salah
              {snapshot.nextIsTomorrow ? ' (Tomorrow)' : ''}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-bold tracking-tight text-ink">
                {snapshot.nextPrayer.name}
              </span>
              <span
                lang="ar"
                dir="rtl"
                className="font-arabic text-xl leading-none text-brand-ink"
              >
                {snapshot.nextPrayer.arabic}
              </span>
              <span aria-hidden="true" className="text-gold text-xs">
                ·
              </span>
              <span className="text-sm font-bold text-brand-ink tabular-nums">
                {snapshot.nextPrayer.formatted}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-muted tabular-nums">
              Current Window:{' '}
              <span className="font-semibold text-ink">
                {snapshot.previousPrayer.name} → {snapshot.nextPrayer.name}
              </span>
              <span aria-hidden="true" className="mx-1.5 text-gold">
                ·
              </span>
              <span>Total Gap {snapshot.totalWindowHM}</span>
            </p>
          </div>

          <div className="sm:text-end">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
              Time Remaining
            </p>
            <p
              aria-live="off"
              className="mt-0.5 font-mono text-3xl font-bold tracking-tight text-brand-ink tabular-nums sm:text-4xl"
            >
              {snapshot.remainingHMS}
            </p>
          </div>
        </div>

        {/* Visual Progress Meter */}
        <div className="mt-4">
          <div
            role="progressbar"
            aria-label={`Progress from ${snapshot.previousPrayer.name} to ${snapshot.nextPrayer.name}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(snapshot.progressPercent)}
            className="h-3 w-full overflow-hidden rounded-full border border-line bg-canvas"
          >
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-300"
              style={{ width: `${snapshot.progressPercent.toFixed(1)}%` }}
            />
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tabular-nums">
            <span className="text-muted">
              Elapsed:{' '}
              <span className="text-ink">
                {snapshot.elapsedHMS}
              </span>{' '}
              (from {snapshot.previousPrayer.name}{' '}
              {snapshot.previousWasYesterday ? 'yesterday ' : ''}
              {snapshot.previousPrayer.formatted})
            </span>

            <span className="text-brand-ink">
              {Math.round(snapshot.progressPercent)}% elapsed ·{' '}
              {snapshot.remainingHMS} remaining
            </span>
          </div>
        </div>
      </div>

      {/* Sehri & Iftar Daily Times */}
      {variant === 'home' && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-inset px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-gold">
                <Moon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
                  Sehri Ends (Subh-e-Sadiq)
                </p>
                <p className="text-xs font-medium text-muted">
                  Fajr Start · {methodLabel}
                </p>
              </div>
            </div>
            <span className="font-mono text-lg font-extrabold tracking-tight text-brand-ink tabular-nums whitespace-nowrap">
              {snapshot.sehriEndsFormatted}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-inset px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand text-gold">
                <Sun className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
                  Iftar Time (Sunset)
                </p>
                <p className="text-xs font-medium text-muted">
                  Maghrib Start
                </p>
              </div>
            </div>
            <span className="font-mono text-lg font-extrabold tracking-tight text-brand-ink tabular-nums whitespace-nowrap">
              {snapshot.iftarFormatted}
            </span>
          </div>
        </div>
      )}

      {/* Consecutive Prayer Time Windows */}
      <div className="mt-4">
        <p className="text-xs font-semibold text-muted">
          Consecutive Prayer Time Windows
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {snapshot.windows.map((win) => (
            <div
              key={win.id}
              className={`rounded-xl border p-3 transition-colors ${
                win.isActive
                  ? 'border-gold bg-tint'
                  : 'border-line bg-inset'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`text-xs font-bold ${
                    win.isActive ? 'text-brand-ink' : 'text-ink'
                  }`}
                >
                  {win.fromName} → {win.toName}
                </span>
                {win.isActive && (
                  <span className="text-[10px] font-bold uppercase tracking-wide text-gold">
                    Active
                  </span>
                )}
              </div>

              <p
                className={`mt-1 text-base font-bold tabular-nums ${
                  win.isActive ? 'text-brand-ink' : 'text-ink'
                }`}
              >
                {win.durationLabel}
              </p>

              <p className="mt-0.5 text-[11px] font-medium text-muted tabular-nums">
                {win.fromFormatted} – {win.toFormatted}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
