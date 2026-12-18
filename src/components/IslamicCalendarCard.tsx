import React, { useMemo, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Star,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { HijriCountryView } from '../hooks/useHijriAdjustments';
import {
  KEY_ISLAMIC_OCCASIONS,
  buildMonthGrid,
  formatHijriString,
  formatOccasionDate,
  getCalendarYmdInTimeZone,
  getIndiaHijriForYmd,
  getSaudiHijriForYmd,
  toDateKey,
} from '../utils/islamicCalendar';

interface IslamicCalendarCardProps {
  indiaAdjust: number;
  saudiAdjust: number;
  activeCountry: HijriCountryView;
  onAdjustCountry: (country: HijriCountryView, delta: -1 | 1) => void;
  onResetCountry: (country: HijriCountryView) => void;
  onSelectActiveCountry: (country: HijriCountryView) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatOffsetTag(offset: number): string {
  if (offset === 0) return '0d';
  return offset > 0 ? `+${offset}d` : `${offset}d`;
}

export const IslamicCalendarCard: React.FC<IslamicCalendarCardProps> = ({
  indiaAdjust,
  saudiAdjust,
  activeCountry,
  onAdjustCountry,
  onResetCountry,
  onSelectActiveCountry,
}) => {
  const { t } = useLanguage();
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedKey, setSelectedKey] = useState(toDateKey(today));

  const todayIndia = useMemo(() => {
    const ymd = getCalendarYmdInTimeZone(today, 'Asia/Kolkata');
    return getIndiaHijriForYmd(ymd.year, ymd.monthIndex, ymd.day, indiaAdjust);
  }, [today, indiaAdjust]);

  const todaySaudi = useMemo(() => {
    const ymd = getCalendarYmdInTimeZone(today, 'Asia/Riyadh');
    return getSaudiHijriForYmd(ymd.year, ymd.monthIndex, ymd.day, saudiAdjust);
  }, [today, saudiAdjust]);

  const todayGregorian = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(today),
    [today],
  );

  const monthData = useMemo(
    () =>
      buildMonthGrid(viewYear, viewMonth, today, {
        indiaAdjust,
        saudiAdjust,
        activeCountry,
      }),
    [viewYear, viewMonth, today, indiaAdjust, saudiAdjust, activeCountry],
  );

  const selectedCell = useMemo(
    () => monthData.days.find((d) => d.dateKey === selectedKey) ?? monthData.days[0],
    [monthData.days, selectedKey],
  );

  const monthOccasions = useMemo(
    () => monthData.days.filter((d) => d.occasion !== null),
    [monthData.days],
  );

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
      return;
    }
    setViewMonth((m) => m - 1);
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
      return;
    }
    setViewMonth((m) => m + 1);
  };

  const goToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedKey(toDateKey(today));
  };

  const isCurrentMonth =
    viewYear === today.getFullYear() && viewMonth === today.getMonth();

  return (
    <div className="space-y-6">
      {/* Live Today Comparison: India vs Saudi Arabia + Gregorian + Manual +1/-1 Day Adjustment */}
      <section
        aria-labelledby="dual-hijri-heading"
        className="rounded-2xl border border-line bg-card p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              {t.calendarKicker}
            </p>
            <h2 id="dual-hijri-heading" className="mt-1 text-xl font-bold tracking-tight text-ink">
              {t.calendarGregorianLabel}: {todayGregorian}
            </h2>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* India Card */}
          <div
            className={`rounded-xl border p-4 ${
              activeCountry === 'india'
                ? 'border-gold bg-inset'
                : 'border-line bg-inset'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-brand-ink">{t.calendarIndiaLabel}</p>
                <p className="text-[11px] text-muted">{t.calendarIndiaSub}</p>
              </div>
              <span className="text-xs font-bold text-gold tabular-nums">
                {formatOffsetTag(indiaAdjust)}
              </span>
            </div>

            <p className="mt-2.5 text-xl font-bold tracking-tight text-ink tabular-nums">
              {formatHijriString(todayIndia)}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onAdjustCountry('india', -1)}
                aria-label="Decrease India Hijri date by 1 day"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5 text-brand-ink" strokeWidth={2.2} aria-hidden="true" />
                <span>-1</span>
              </button>
              <button
                type="button"
                onClick={() => onAdjustCountry('india', 1)}
                aria-label="Increase India Hijri date by 1 day"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-brand-ink" strokeWidth={2.2} aria-hidden="true" />
                <span>+1</span>
              </button>
              {indiaAdjust !== 0 && (
                <button
                  type="button"
                  onClick={() => onResetCountry('india')}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-muted hover:text-ink cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  <span>{t.calendarResetAdjust}</span>
                </button>
              )}
            </div>
          </div>

          {/* Saudi Arabia Card */}
          <div
            className={`rounded-xl border p-4 ${
              activeCountry === 'saudi'
                ? 'border-gold bg-inset'
                : 'border-line bg-inset'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-brand-ink">{t.calendarSaudiLabel}</p>
                <p className="text-[11px] text-muted">{t.calendarSaudiSub}</p>
              </div>
              <span className="text-xs font-bold text-gold tabular-nums">
                {formatOffsetTag(saudiAdjust)}
              </span>
            </div>

            <p className="mt-2.5 text-xl font-bold tracking-tight text-ink tabular-nums">
              {formatHijriString(todaySaudi)}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onAdjustCountry('saudi', -1)}
                aria-label="Decrease Saudi Arabia Hijri date by 1 day"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5 text-brand-ink" strokeWidth={2.2} aria-hidden="true" />
                <span>-1</span>
              </button>
              <button
                type="button"
                onClick={() => onAdjustCountry('saudi', 1)}
                aria-label="Increase Saudi Arabia Hijri date by 1 day"
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 text-brand-ink" strokeWidth={2.2} aria-hidden="true" />
                <span>+1</span>
              </button>
              {saudiAdjust !== 0 && (
                <button
                  type="button"
                  onClick={() => onResetCountry('saudi')}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-2.5 text-xs font-semibold text-muted hover:text-ink cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                  <span>{t.calendarResetAdjust}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-inset p-3.5 text-xs leading-relaxed text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
          <p>{t.calendarMoonNote}</p>
        </div>
      </section>

      {/* Monthly Grid */}
      <section
        aria-labelledby="islamic-calendar-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              {t.calendarGridToggle} · {activeCountry === 'india' ? 'India' : 'Saudi Arabia'}
            </p>
            <h3
              id="islamic-calendar-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-ink"
            >
              {monthData.gregorianLabel}
            </h3>
            <p className="mt-0.5 text-xs font-semibold text-brand-ink tabular-nums">
              {monthData.hijriSpanLabel}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Select country Hijri grid"
              className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-inset p-1"
            >
              <button
                type="button"
                onClick={() => onSelectActiveCountry('india')}
                aria-pressed={activeCountry === 'india'}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  activeCountry === 'india'
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                India
              </button>
              <button
                type="button"
                onClick={() => onSelectActiveCountry('saudi')}
                aria-pressed={activeCountry === 'saudi'}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  activeCountry === 'saudi'
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                Saudi
              </button>
            </div>

            {!isCurrentMonth && (
              <button
                type="button"
                onClick={goToday}
                className="min-h-[44px] rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
              >
                Today
              </button>
            )}

            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="Previous month"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-line bg-inset text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={goNextMonth}
              aria-label="Next month"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-line bg-inset text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="mt-5 grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((day) => (
            <div
              key={day}
              className="py-1.5 text-[11px] font-bold tracking-tight text-muted"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Monthly Calendar Grid */}
        <div className="mt-1 grid grid-cols-7 gap-1.5">
          {Array.from({ length: monthData.leadingBlanks }).map((_, idx) => (
            <div key={`blank-${idx}`} aria-hidden="true" className="min-h-[54px]" />
          ))}

          {monthData.days.map((cell) => {
            const isSelected = selectedCell?.dateKey === cell.dateKey;
            const hasOccasion = cell.occasion !== null;
            let cellStyle = 'border-line bg-card text-ink hover:bg-inset';
            if (isSelected) {
              cellStyle = 'border-brand bg-brand text-on-brand';
            } else if (cell.isToday) {
              cellStyle = 'border-gold bg-inset text-brand-ink';
            } else if (hasOccasion) {
              cellStyle = 'border-gold/60 bg-inset text-ink hover:border-brand-ink';
            }

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() => setSelectedKey(cell.dateKey)}
                aria-pressed={isSelected}
                aria-label={`${cell.date.toDateString()}, ${formatHijriString(cell.activeHijri)}${
                  cell.occasion ? `, ${cell.occasion.title}` : ''
                }`}
                className={`relative flex min-h-[54px] flex-col items-center justify-center rounded-xl border px-1 py-1.5 transition-colors tabular-nums cursor-pointer ${cellStyle}`}
              >
                <span className="text-sm font-bold leading-none">
                  {cell.gregorianDay}
                </span>
                <span
                  className={`mt-1 text-[10px] font-semibold leading-none ${
                    isSelected || hasOccasion ? 'text-gold' : 'text-muted'
                  }`}
                >
                  {cell.activeHijri.day}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Date Detail Showing Both Countries + Gregorian */}
        {selectedCell && (
          <div className="mt-5 rounded-xl border border-line bg-inset p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-ink">
                <CalendarIcon className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>
                  {new Intl.DateTimeFormat('en-US', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }).format(selectedCell.date)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 border-t border-line pt-2.5 text-xs sm:grid-cols-2">
              <div>
                <span className="font-semibold text-muted">{t.calendarIndiaLabel}: </span>
                <span className="font-bold text-ink tabular-nums">
                  {formatHijriString(selectedCell.indiaHijri)}
                </span>
              </div>
              <div>
                <span className="font-semibold text-muted">{t.calendarSaudiLabel}: </span>
                <span className="font-bold text-ink tabular-nums">
                  {formatHijriString(selectedCell.saudiHijri)}
                </span>
              </div>
            </div>

            {selectedCell.occasion && (
              <div className="border-t border-line pt-2.5 text-xs">
                <span className="font-bold text-brand-ink">{selectedCell.occasion.title}</span>
                <span aria-hidden="true" className="mx-1.5 text-gold">
                  ·
                </span>
                <span className="text-muted">{selectedCell.occasion.description}</span>
              </div>
            )}
          </div>
        )}

        {monthOccasions.length > 0 && (
          <div className="mt-4 border-t border-line pt-4">
            <h4 className="text-xs font-bold tracking-wide text-brand-ink">
              {t.calendarOccasionsMonth}
            </h4>
            <div className="mt-2 space-y-1.5">
              {monthOccasions.map((item) => (
                <div
                  key={item.dateKey}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span className="font-semibold text-ink">{item.occasion?.title}</span>
                  <span className="font-medium text-muted tabular-nums">
                    {item.activeHijri.day} {item.activeHijri.monthName} ·{' '}
                    {item.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Key Annual Islamic Dates Reference */}
      <section
        aria-labelledby="key-occasions-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          <h3 id="key-occasions-heading" className="text-sm font-bold text-ink">
            {t.calendarKeyDates}
          </h3>
        </div>
        <p className="mt-1 text-xs text-muted">{t.calendarMoonNote}</p>

        <div className="mt-4 divide-y divide-line border-t border-line">
          {KEY_ISLAMIC_OCCASIONS.map((occasion) => (
            <div
              key={occasion.title}
              className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="text-sm font-bold text-ink">{occasion.title}</div>
                <div className="text-xs text-muted">{occasion.description}</div>
              </div>
              <div className="text-xs font-bold text-brand-ink tabular-nums whitespace-nowrap shrink-0">
                {formatOccasionDate(occasion)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
