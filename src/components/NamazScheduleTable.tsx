import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import type { PrayerLocation } from '../hooks/usePrayerSettings';
import {
  type AsrMethod,
  type PrayerOffsets,
  computeNamazScheduleChart,
  getTimeZoneOffsetHours,
} from '../utils/prayerTimes';

interface NamazScheduleTableProps {
  location: PrayerLocation;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}

export const NamazScheduleTable: React.FC<NamazScheduleTableProps> = ({
  location,
  asrMethod,
  offsets,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const tzOffsetHours = location.timeZone
    ? getTimeZoneOffsetHours(location.timeZone, now)
    : location.manualTzOffset;

  const schedule = useMemo(
    () =>
      computeNamazScheduleChart({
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
      aria-labelledby="namaz-timetable-heading"
      className="rounded-2xl border border-line bg-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
            <CalendarDays className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-wide text-gold">
              Shuru &amp; Khatm Window Chart · {methodLabel}
            </p>
            <h2
              id="namaz-timetable-heading"
              className="mt-0.5 text-lg font-bold tracking-tight text-ink sm:text-xl"
            >
              Namaz Time Table Chart
            </h2>
            <p className="mt-0.5 text-xs font-medium text-muted tabular-nums">
              {location.label}
              <span aria-hidden="true" className="mx-1.5 text-gold">
                ·
              </span>
              <span>{schedule.locationDateLabel}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-line">
        <table className="w-full border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-line bg-inset text-xs font-bold uppercase tracking-wider text-muted">
              <th scope="col" className="px-4 py-3 text-start">
                Prayer / Marker
              </th>
              <th scope="col" className="px-4 py-3 text-start whitespace-nowrap">
                Shuru (Start)
              </th>
              <th scope="col" className="px-4 py-3 text-start whitespace-nowrap">
                Khatm (End)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {schedule.rows.map((row) => (
              <tr
                key={row.id}
                className={
                  row.isActive
                    ? 'bg-tint font-bold text-ink'
                    : 'bg-card font-medium text-ink'
                }
              >
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className={
                        row.isActive
                          ? 'text-brand-ink font-bold'
                          : row.isMarker
                            ? 'text-muted font-semibold'
                            : 'text-ink font-semibold'
                      }
                    >
                      {row.name}
                    </span>
                    <span
                      lang="ar"
                      dir="rtl"
                      className="font-arabic text-base leading-none text-brand-ink"
                    >
                      {row.arabic}
                    </span>
                    {row.isActive && (
                      <span className="text-[11px] font-bold uppercase tracking-wide text-gold">
                        · ACTIVE
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3.5 font-mono text-xs sm:text-sm tabular-nums whitespace-nowrap">
                  {row.startFormatted}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs sm:text-sm tabular-nums whitespace-nowrap">
                  {row.endFormatted}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
