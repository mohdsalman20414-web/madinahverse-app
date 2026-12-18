export type PrayerId = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export type AsrMethod = 'standard' | 'hanafi';

export type PrayerOffsets = Record<PrayerId, number>;

export interface PrayerTimeEntry {
  id: PrayerId;
  name: string;
  arabic: string;
  minutesFromMidnight: number;
  formatted: string;
}

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

function sinDeg(d: number): number {
  return Math.sin(d * DEG_TO_RAD);
}

function cosDeg(d: number): number {
  return Math.cos(d * DEG_TO_RAD);
}

function tanDeg(d: number): number {
  return Math.tan(d * DEG_TO_RAD);
}

function asinDeg(x: number): number {
  return Math.asin(Math.max(-1, Math.min(1, x))) * RAD_TO_DEG;
}

function acosDeg(x: number): number {
  return Math.acos(Math.max(-1, Math.min(1, x))) * RAD_TO_DEG;
}

function atan2Deg(y: number, x: number): number {
  return Math.atan2(y, x) * RAD_TO_DEG;
}

function fixAngle(angle: number): number {
  return ((angle % 360) + 360) % 360;
}

function getJulianDay(year: number, month: number, day: number): number {
  let y = year;
  let m = month;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const a = Math.floor(y / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524.5;
}

function getSolarPosition(jd: number): { declination: number; eqTimeHours: number } {
  const d = jd - 2451545.0;
  const g = fixAngle(357.529 + 0.98560028 * d);
  const q = fixAngle(280.459 + 0.98564736 * d);
  const l = fixAngle(q + 1.915 * sinDeg(g) + 0.02 * sinDeg(2 * g));

  const e = 23.439 - 0.00000036 * d;
  const ra = atan2Deg(cosDeg(e) * sinDeg(l), cosDeg(l)) / 15;
  const eqTimeHours = q / 15 - (((ra % 24) + 24) % 24);
  let normalizedEq = eqTimeHours;
  if (normalizedEq > 12) {
    normalizedEq -= 24;
  } else if (normalizedEq < -12) {
    normalizedEq += 24;
  }
  const declination = asinDeg(sinDeg(e) * sinDeg(l));

  return { declination, eqTimeHours: normalizedEq };
}

function computeHourAngleHours(lat: number, decl: number, sunAltitudeDeg: number): number {
  const numerator = sinDeg(sunAltitudeDeg) - sinDeg(lat) * sinDeg(decl);
  const denominator = cosDeg(lat) * cosDeg(decl);
  if (Math.abs(denominator) < 0.0001) return 6;
  const ratio = numerator / denominator;
  if (ratio <= -1) return 12;
  if (ratio >= 1) return 0;
  return acosDeg(ratio) / 15;
}

export function getTimeZoneOffsetHours(timeZone: string, date: Date): number {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(date);
    const tzName = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';
    const match = tzName.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
    if (!match) return 0;
    const sign = match[1] === '-' ? -1 : 1;
    const hours = Number.parseInt(match[2], 10);
    const mins = match[3] ? Number.parseInt(match[3], 10) : 0;
    return sign * (hours + mins / 60);
  } catch {
    return -date.getTimezoneOffset() / 60;
  }
}

export function formatMinutesToTime(totalMinutes: number): string {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function computeDailyPrayerTimes(params: {
  date: Date;
  lat: number;
  lng: number;
  timeZoneOffsetHours: number;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}): PrayerTimeEntry[] {
  const { date, lat, lng, timeZoneOffsetHours, asrMethod, offsets } = params;

  const jd = getJulianDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const { declination, eqTimeHours } = getSolarPosition(jd);

  const solarNoonHours = 12 + timeZoneOffsetHours - lng / 15 - eqTimeHours;
  const fajrHa = computeHourAngleHours(lat, declination, -18);
  const maghribHa = computeHourAngleHours(lat, declination, -0.833);
  const ishaHa = computeHourAngleHours(lat, declination, -18);

  const shadowFactor = asrMethod === 'hanafi' ? 2 : 1;
  const asrAltitude =
    Math.atan(1 / (shadowFactor + tanDeg(Math.abs(lat - declination)))) * RAD_TO_DEG;
  const asrHa = computeHourAngleHours(lat, declination, asrAltitude);

  const rawHours: Record<PrayerId, number> = {
    fajr: solarNoonHours - fajrHa,
    dhuhr: solarNoonHours + 2 / 60,
    asr: solarNoonHours + asrHa,
    maghrib: solarNoonHours + maghribHa,
    isha: solarNoonHours + ishaHa,
  };

  const definitions: Array<{ id: PrayerId; name: string; arabic: string }> = [
    { id: 'fajr', name: 'Fajr', arabic: 'الْفَجْر' },
    { id: 'dhuhr', name: 'Dhuhr', arabic: 'الظُّهْر' },
    { id: 'asr', name: 'Asr', arabic: 'الْعَصْر' },
    { id: 'maghrib', name: 'Maghrib', arabic: 'الْمَغْرِب' },
    { id: 'isha', name: 'Isha', arabic: 'الْعِشَاء' },
  ];

  return definitions.map((def) => {
    const minutes = Math.round(rawHours[def.id] * 60) + (offsets[def.id] || 0);
    return {
      id: def.id,
      name: def.name,
      arabic: def.arabic,
      minutesFromMidnight: minutes,
      formatted: formatMinutesToTime(minutes),
    };
  });
}

export function findNextPrayerId(prayers: PrayerTimeEntry[], now: Date): PrayerId {
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const upcoming = prayers.find((p) => p.minutesFromMidnight > currentMinutes);
  return upcoming ? upcoming.id : prayers[0].id;
}

export interface PrayerWindowInfo {
  id: string;
  fromId: PrayerId;
  toId: PrayerId;
  fromName: string;
  toName: string;
  fromFormatted: string;
  toFormatted: string;
  durationSeconds: number;
  durationLabel: string;
  isActive: boolean;
}

export interface NamazCountdownSnapshot {
  previousPrayer: PrayerTimeEntry;
  nextPrayer: PrayerTimeEntry;
  nextIsTomorrow: boolean;
  previousWasYesterday: boolean;
  remainingSeconds: number;
  elapsedSeconds: number;
  totalWindowSeconds: number;
  progressPercent: number;
  remainingHMS: string;
  elapsedHMS: string;
  totalWindowHM: string;
  sehriEndsFormatted: string;
  iftarFormatted: string;
  windows: PrayerWindowInfo[];
  locationClockFormatted: string;
}

export function formatDurationHMS(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatDurationHM(totalSeconds: number): string {
  const totalMinutes = Math.max(0, Math.round(totalSeconds / 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${String(minutes).padStart(2, '0')}m`;
}

export function computeNamazCountdown(params: {
  now: Date;
  lat: number;
  lng: number;
  timeZoneOffsetHours: number;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}): NamazCountdownSnapshot {
  const { now, lat, lng, timeZoneOffsetHours, asrMethod, offsets } = params;

  const shifted = new Date(now.getTime() + timeZoneOffsetHours * 3600_000);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth();
  const day = shifted.getUTCDate();
  const nowSecondsInDay =
    shifted.getUTCHours() * 3600 + shifted.getUTCMinutes() * 60 + shifted.getUTCSeconds();

  const hours24 = shifted.getUTCHours();
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const locationClockFormatted = `${hours12}:${String(shifted.getUTCMinutes()).padStart(2, '0')}:${String(shifted.getUTCSeconds()).padStart(2, '0')} ${period}`;

  const todayDate = new Date(year, month, day);
  const yesterdayDate = new Date(year, month, day - 1);
  const tomorrowDate = new Date(year, month, day + 1);

  const todayPrayers = computeDailyPrayerTimes({
    date: todayDate,
    lat,
    lng,
    timeZoneOffsetHours,
    asrMethod,
    offsets,
  });
  const yesterdayPrayers = computeDailyPrayerTimes({
    date: yesterdayDate,
    lat,
    lng,
    timeZoneOffsetHours,
    asrMethod,
    offsets,
  });
  const tomorrowPrayers = computeDailyPrayerTimes({
    date: tomorrowDate,
    lat,
    lng,
    timeZoneOffsetHours,
    asrMethod,
    offsets,
  });

  const fajrSec = todayPrayers[0].minutesFromMidnight * 60;
  const ishaSec = todayPrayers[4].minutesFromMidnight * 60;

  let previousPrayer: PrayerTimeEntry;
  let nextPrayer: PrayerTimeEntry;
  let prevSec: number;
  let nextSec: number;
  let nextIsTomorrow = false;
  let previousWasYesterday = false;

  if (nowSecondsInDay < fajrSec) {
    previousPrayer = yesterdayPrayers[4];
    nextPrayer = todayPrayers[0];
    prevSec = yesterdayPrayers[4].minutesFromMidnight * 60 - 86400;
    nextSec = fajrSec;
    previousWasYesterday = true;
  } else {
    const nextIdx = todayPrayers.findIndex((p) => p.minutesFromMidnight * 60 > nowSecondsInDay);
    if (nextIdx > 0) {
      previousPrayer = todayPrayers[nextIdx - 1];
      nextPrayer = todayPrayers[nextIdx];
      prevSec = previousPrayer.minutesFromMidnight * 60;
      nextSec = nextPrayer.minutesFromMidnight * 60;
    } else {
      previousPrayer = todayPrayers[4];
      nextPrayer = tomorrowPrayers[0];
      prevSec = ishaSec;
      nextSec = tomorrowPrayers[0].minutesFromMidnight * 60 + 86400;
      nextIsTomorrow = true;
    }
  }

  const remainingSeconds = Math.max(0, nextSec - nowSecondsInDay);
  const elapsedSeconds = Math.max(0, nowSecondsInDay - prevSec);
  const totalWindowSeconds = Math.max(1, nextSec - prevSec);
  const progressPercent = Math.min(100, Math.max(0, (elapsedSeconds / totalWindowSeconds) * 100));

  const windows: PrayerWindowInfo[] = [];
  for (let i = 0; i < 4; i++) {
    const fromP = todayPrayers[i];
    const toP = todayPrayers[i + 1];
    const durSec = Math.max(60, (toP.minutesFromMidnight - fromP.minutesFromMidnight) * 60);
    windows.push({
      id: `${fromP.id}-${toP.id}`,
      fromId: fromP.id,
      toId: toP.id,
      fromName: fromP.name,
      toName: toP.name,
      fromFormatted: fromP.formatted,
      toFormatted: toP.formatted,
      durationSeconds: durSec,
      durationLabel: formatDurationHM(durSec),
      isActive: previousPrayer.id === fromP.id && nextPrayer.id === toP.id,
    });
  }

  const nightDurationSec = Math.max(
    60,
    (tomorrowPrayers[0].minutesFromMidnight + 1440 - todayPrayers[4].minutesFromMidnight) * 60,
  );
  windows.push({
    id: 'isha-fajr',
    fromId: 'isha',
    toId: 'fajr',
    fromName: todayPrayers[4].name,
    toName: tomorrowPrayers[0].name,
    fromFormatted: todayPrayers[4].formatted,
    toFormatted: tomorrowPrayers[0].formatted,
    durationSeconds: nightDurationSec,
    durationLabel: formatDurationHM(nightDurationSec),
    isActive: previousPrayer.id === 'isha' && nextPrayer.id === 'fajr',
  });

  return {
    previousPrayer,
    nextPrayer,
    nextIsTomorrow,
    previousWasYesterday,
    remainingSeconds,
    elapsedSeconds,
    totalWindowSeconds,
    progressPercent,
    remainingHMS: formatDurationHMS(remainingSeconds),
    elapsedHMS: formatDurationHMS(elapsedSeconds),
    totalWindowHM: formatDurationHM(totalWindowSeconds),
    sehriEndsFormatted: todayPrayers[0].formatted,
    iftarFormatted: todayPrayers[3].formatted,
    windows,
    locationClockFormatted,
  };
}

export interface NamazScheduleRow {
  id: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
  name: string;
  arabic: string;
  startMinutes: number;
  endMinutes: number;
  startFormatted: string;
  endFormatted: string;
  isActive: boolean;
  isMarker?: boolean;
}

export interface NamazScheduleChart {
  locationDateLabel: string;
  rows: NamazScheduleRow[];
}

function computeSunriseMinutes(params: {
  date: Date;
  lat: number;
  lng: number;
  timeZoneOffsetHours: number;
}): number {
  const { date, lat, lng, timeZoneOffsetHours } = params;
  const jd = getJulianDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
  const { declination, eqTimeHours } = getSolarPosition(jd);
  const solarNoonHours = 12 + timeZoneOffsetHours - lng / 15 - eqTimeHours;
  const sunriseHa = computeHourAngleHours(lat, declination, -0.833);
  return Math.round((solarNoonHours - sunriseHa) * 60);
}

export function computeNamazScheduleChart(params: {
  now: Date;
  lat: number;
  lng: number;
  timeZoneOffsetHours: number;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}): NamazScheduleChart {
  const { now, lat, lng, timeZoneOffsetHours, asrMethod, offsets } = params;

  const shifted = new Date(now.getTime() + timeZoneOffsetHours * 3600_000);
  const year = shifted.getUTCFullYear();
  const month = shifted.getUTCMonth();
  const day = shifted.getUTCDate();
  const nowMinutesInDay = shifted.getUTCHours() * 60 + shifted.getUTCMinutes();

  const locationDateLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(shifted);

  const todayDate = new Date(year, month, day);
  const tomorrowDate = new Date(year, month, day + 1);

  const todayPrayers = computeDailyPrayerTimes({
    date: todayDate,
    lat,
    lng,
    timeZoneOffsetHours,
    asrMethod,
    offsets,
  });
  const tomorrowPrayers = computeDailyPrayerTimes({
    date: tomorrowDate,
    lat,
    lng,
    timeZoneOffsetHours,
    asrMethod,
    offsets,
  });

  const sunriseMin = computeSunriseMinutes({
    date: todayDate,
    lat,
    lng,
    timeZoneOffsetHours,
  });

  const [fajr, dhuhr, asr, maghrib, isha] = todayPrayers;
  const tomorrowFajr = tomorrowPrayers[0];

  const rows: NamazScheduleRow[] = [
    {
      id: 'fajr',
      name: 'Fajr',
      arabic: fajr.arabic,
      startMinutes: fajr.minutesFromMidnight,
      endMinutes: sunriseMin,
      startFormatted: fajr.formatted,
      endFormatted: formatMinutesToTime(sunriseMin),
      isActive: nowMinutesInDay >= fajr.minutesFromMidnight && nowMinutesInDay < sunriseMin,
    },
    {
      id: 'sunrise',
      name: 'Sunrise Marker',
      arabic: 'طُلُوعِ آفتاب',
      startMinutes: sunriseMin,
      endMinutes: dhuhr.minutesFromMidnight,
      startFormatted: formatMinutesToTime(sunriseMin),
      endFormatted: dhuhr.formatted,
      isActive: nowMinutesInDay >= sunriseMin && nowMinutesInDay < dhuhr.minutesFromMidnight,
      isMarker: true,
    },
    {
      id: 'dhuhr',
      name: 'Zuhr',
      arabic: dhuhr.arabic,
      startMinutes: dhuhr.minutesFromMidnight,
      endMinutes: asr.minutesFromMidnight,
      startFormatted: dhuhr.formatted,
      endFormatted: asr.formatted,
      isActive:
        nowMinutesInDay >= dhuhr.minutesFromMidnight &&
        nowMinutesInDay < asr.minutesFromMidnight,
    },
    {
      id: 'asr',
      name: 'Asr',
      arabic: asr.arabic,
      startMinutes: asr.minutesFromMidnight,
      endMinutes: maghrib.minutesFromMidnight,
      startFormatted: asr.formatted,
      endFormatted: maghrib.formatted,
      isActive:
        nowMinutesInDay >= asr.minutesFromMidnight &&
        nowMinutesInDay < maghrib.minutesFromMidnight,
    },
    {
      id: 'maghrib',
      name: 'Maghrib',
      arabic: maghrib.arabic,
      startMinutes: maghrib.minutesFromMidnight,
      endMinutes: isha.minutesFromMidnight,
      startFormatted: maghrib.formatted,
      endFormatted: isha.formatted,
      isActive:
        nowMinutesInDay >= maghrib.minutesFromMidnight &&
        nowMinutesInDay < isha.minutesFromMidnight,
    },
    {
      id: 'isha',
      name: 'Isha',
      arabic: isha.arabic,
      startMinutes: isha.minutesFromMidnight,
      endMinutes: tomorrowFajr.minutesFromMidnight,
      startFormatted: isha.formatted,
      endFormatted: tomorrowFajr.formatted,
      isActive:
        nowMinutesInDay >= isha.minutesFromMidnight ||
        nowMinutesInDay < fajr.minutesFromMidnight,
    },
  ];

  return {
    locationDateLabel,
    rows,
  };
}

