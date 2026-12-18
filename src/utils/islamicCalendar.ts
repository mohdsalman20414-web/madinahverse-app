export interface HijriParts {
  day: number;
  monthNumber: number;
  monthName: string;
  year: number;
}

export interface IslamicOccasion {
  hijriMonth: number;
  hijriDay: number;
  title: string;
  description: string;
}

export interface CalendarDayCell {
  dateKey: string;
  date: Date;
  gregorianDay: number;
  indiaHijri: HijriParts;
  saudiHijri: HijriParts;
  activeHijri: HijriParts;
  isToday: boolean;
  occasion: IslamicOccasion | null;
}

const HIJRI_MONTH_NAMES = [
  'Muharram',
  'Safar',
  "Rabi' al-Awwal",
  "Rabi' al-Thani",
  'Jumada al-Ula',
  'Jumada al-Akhirah',
  'Rajab',
  "Sha'ban",
  'Ramadan',
  'Shawwal',
  "Dhul Qa'dah",
  'Dhul Hijjah',
];

export const KEY_ISLAMIC_OCCASIONS: IslamicOccasion[] = [
  {
    hijriMonth: 1,
    hijriDay: 1,
    title: 'Islamic New Year',
    description: 'First day of Muharram and the new Hijri year.',
  },
  {
    hijriMonth: 1,
    hijriDay: 10,
    title: 'Day of Ashura',
    description: '10th of Muharram — recommended day of fasting and reflection.',
  },
  {
    hijriMonth: 3,
    hijriDay: 12,
    title: 'Milad-un-Nabi ﷺ',
    description: 'Commemoration of the blessed birth of Prophet Muhammad ﷺ.',
  },
  {
    hijriMonth: 7,
    hijriDay: 27,
    title: 'Shab-e-Meraj',
    description: 'Night of the Miraculous Night Journey and Ascension.',
  },
  {
    hijriMonth: 8,
    hijriDay: 15,
    title: 'Shab-e-Barat',
    description: '15th night of Sha’ban — night of prayer and seeking forgiveness.',
  },
  {
    hijriMonth: 9,
    hijriDay: 1,
    title: 'Start of Ramadan',
    description: 'Beginning of the blessed month of fasting and Quran.',
  },
  {
    hijriMonth: 9,
    hijriDay: 27,
    title: 'Laylat al-Qadr (Observed)',
    description: 'One of the odd nights in the last ten nights of Ramadan.',
  },
  {
    hijriMonth: 10,
    hijriDay: 1,
    title: 'Eid al-Fitr',
    description: 'Festival of breaking the fast at the beginning of Shawwal.',
  },
  {
    hijriMonth: 12,
    hijriDay: 9,
    title: 'Day of Arafah',
    description: 'Peak day of Hajj and recommended fast for non-pilgrims.',
  },
  {
    hijriMonth: 12,
    hijriDay: 10,
    title: 'Eid al-Adha',
    description: 'Festival of Sacrifice honoring Prophet Ibrahim (AS).',
  },
];

function createHijriFormatter(): Intl.DateTimeFormat | null {
  try {
    return new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    });
  } catch {
    try {
      return new Intl.DateTimeFormat('en-u-ca-islamic', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
    } catch {
      return null;
    }
  }
}

const hijriNumericFormatter = createHijriFormatter();

// Algorithmic Kuwaiti/tabular Gregorian-to-Hijri fallback when Intl Islamic calendar is unavailable
function tabularGregorianToHijri(utcNoonDate: Date): HijriParts {
  const day = utcNoonDate.getUTCDate();
  let month = utcNoonDate.getUTCMonth() + 1;
  let year = utcNoonDate.getUTCFullYear();

  if (month < 3) {
    year -= 1;
    month += 12;
  }

  const a = Math.floor(year / 100);
  const b = 2 - a + Math.floor(a / 4);
  const jd =
    Math.floor(365.25 * (year + 4716)) +
    Math.floor(30.6001 * (month + 1)) +
    day +
    b -
    1524;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;

  const hMonth = Math.max(1, Math.min(12, Math.floor((24 * l3) / 709)));
  const hDay = Math.max(1, Math.min(30, l3 - Math.floor((709 * hMonth) / 24)));
  const hYear = 30 * n + j - 30;

  return {
    day: hDay,
    monthNumber: hMonth,
    monthName: HIJRI_MONTH_NAMES[hMonth - 1] ?? 'Muharram',
    year: hYear,
  };
}

function addUtcDays(utcNoonDate: Date, deltaDays: number): Date {
  const copy = new Date(utcNoonDate.getTime());
  copy.setUTCDate(copy.getUTCDate() + deltaDays);
  return copy;
}

export function getCalendarYmdInTimeZone(
  date: Date,
  timeZone: string,
): { year: number; monthIndex: number; day: number } {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    }).formatToParts(date);

    const year = Number.parseInt(parts.find((p) => p.type === 'year')?.value ?? '', 10);
    const month = Number.parseInt(parts.find((p) => p.type === 'month')?.value ?? '', 10);
    const day = Number.parseInt(parts.find((p) => p.type === 'day')?.value ?? '', 10);

    if (!Number.isNaN(year) && !Number.isNaN(month) && !Number.isNaN(day)) {
      return { year, monthIndex: month - 1, day };
    }
  } catch {
    // Fall back to local calendar components
  }

  return {
    year: date.getFullYear(),
    monthIndex: date.getMonth(),
    day: date.getDate(),
  };
}

export function convertYmdToHijri(
  year: number,
  monthIndex: number,
  day: number,
  totalDayShift: number,
): HijriParts {
  // Always anchor to 12:00 UTC to eliminate browser local-timezone off-by-one shifts
  const utcNoon = new Date(Date.UTC(year, monthIndex, day, 12, 0, 0));
  const shiftedUtc = addUtcDays(utcNoon, totalDayShift);

  if (hijriNumericFormatter) {
    const parts = hijriNumericFormatter.formatToParts(shiftedUtc);
    const rawDay = Number.parseInt(parts.find((p) => p.type === 'day')?.value ?? '', 10);
    const rawMonth = Number.parseInt(parts.find((p) => p.type === 'month')?.value ?? '', 10);
    const rawYear = Number.parseInt(parts.find((p) => p.type === 'year')?.value ?? '', 10);

    if (!Number.isNaN(rawDay) && !Number.isNaN(rawMonth) && !Number.isNaN(rawYear)) {
      const monthNumber = Math.max(1, Math.min(12, rawMonth));
      return {
        day: rawDay,
        monthNumber,
        monthName: HIJRI_MONTH_NAMES[monthNumber - 1] ?? 'Muharram',
        year: rawYear,
      };
    }
  }

  return tabularGregorianToHijri(shiftedUtc);
}

/**
 * India local moon-sighting baseline is -1 day relative to Saudi Umm al-Qura
 * (matching standard South Asian Ruet-e-Hilal observation), plus user's saved manual adjustment.
 */
export function getIndiaHijriForYmd(
  year: number,
  monthIndex: number,
  day: number,
  manualAdjust = 0,
): HijriParts {
  return convertYmdToHijri(year, monthIndex, day, -1 + manualAdjust);
}

export function getSaudiHijriForYmd(
  year: number,
  monthIndex: number,
  day: number,
  manualAdjust = 0,
): HijriParts {
  return convertYmdToHijri(year, monthIndex, day, manualAdjust);
}

export function formatHijriString(parts: HijriParts): string {
  return `${parts.day} ${parts.monthName} ${parts.year} AH`;
}

export function findIslamicOccasion(hijriMonth: number, hijriDay: number): IslamicOccasion | null {
  return (
    KEY_ISLAMIC_OCCASIONS.find(
      (item) => item.hijriMonth === hijriMonth && item.hijriDay === hijriDay,
    ) ?? null
  );
}

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`;
}

export function buildMonthGrid(
  year: number,
  monthIndex: number,
  today: Date,
  options: {
    indiaAdjust: number;
    saudiAdjust: number;
    activeCountry: 'india' | 'saudi';
  },
): {
  leadingBlanks: number;
  days: CalendarDayCell[];
  gregorianLabel: string;
  hijriSpanLabel: string;
} {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingBlanks = firstDay.getDay();
  const todayKey = toDateKey(today);

  const days: CalendarDayCell[] = [];
  for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
    const cellDate = new Date(year, monthIndex, dayNum, 12, 0, 0);
    const indiaHijri = getIndiaHijriForYmd(year, monthIndex, dayNum, options.indiaAdjust);
    const saudiHijri = getSaudiHijriForYmd(year, monthIndex, dayNum, options.saudiAdjust);
    const activeHijri = options.activeCountry === 'saudi' ? saudiHijri : indiaHijri;

    days.push({
      dateKey: toDateKey(cellDate),
      date: cellDate,
      gregorianDay: dayNum,
      indiaHijri,
      saudiHijri,
      activeHijri,
      isToday: toDateKey(cellDate) === todayKey,
      occasion: findIslamicOccasion(activeHijri.monthNumber, activeHijri.day),
    });
  }

  const gregorianLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(firstDay);

  const firstHijri = days[0]?.activeHijri;
  const lastHijri = days[days.length - 1]?.activeHijri;

  let hijriSpanLabel = '';
  if (firstHijri && lastHijri) {
    if (firstHijri.monthNumber === lastHijri.monthNumber) {
      hijriSpanLabel = `${firstHijri.monthName} ${firstHijri.year} AH`;
    } else if (firstHijri.year === lastHijri.year) {
      hijriSpanLabel = `${firstHijri.monthName} – ${lastHijri.monthName} ${firstHijri.year} AH`;
    } else {
      hijriSpanLabel = `${firstHijri.monthName} ${firstHijri.year} – ${lastHijri.monthName} ${lastHijri.year} AH`;
    }
  }

  return {
    leadingBlanks,
    days,
    gregorianLabel,
    hijriSpanLabel,
  };
}

export function formatOccasionDate(occasion: IslamicOccasion): string {
  const monthName = HIJRI_MONTH_NAMES[occasion.hijriMonth - 1] ?? '';
  return `${occasion.hijriDay} ${monthName}`;
}
