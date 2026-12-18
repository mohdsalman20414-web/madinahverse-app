import {
  formatHijriString,
  getCalendarYmdInTimeZone,
  getIndiaHijriForYmd,
  getSaudiHijriForYmd,
} from './islamicCalendar';

export interface FormattedDates {
  hijri: string;
  indiaHijri: string;
  saudiHijri: string;
  gregorian: string;
  dayKey: string;
}

export function getTodayDates(
  now: Date = new Date(),
  options: { indiaAdjust?: number; saudiAdjust?: number; activeCountry?: 'india' | 'saudi' } = {},
): FormattedDates {
  const dayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate(),
  ).padStart(2, '0')}`;

  const gregorian = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const indiaYmd = getCalendarYmdInTimeZone(now, 'Asia/Kolkata');
  const saudiYmd = getCalendarYmdInTimeZone(now, 'Asia/Riyadh');

  const indiaParts = getIndiaHijriForYmd(
    indiaYmd.year,
    indiaYmd.monthIndex,
    indiaYmd.day,
    options.indiaAdjust ?? 0,
  );
  const saudiParts = getSaudiHijriForYmd(
    saudiYmd.year,
    saudiYmd.monthIndex,
    saudiYmd.day,
    options.saudiAdjust ?? 0,
  );

  const indiaHijri = formatHijriString(indiaParts);
  const saudiHijri = formatHijriString(saudiParts);
  const hijri = options.activeCountry === 'saudi' ? saudiHijri : indiaHijri;

  return { hijri, indiaHijri, saudiHijri, gregorian, dayKey };
}
