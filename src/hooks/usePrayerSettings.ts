import { useCallback, useEffect, useState } from 'react';
import { CITY_PRESETS, findCityById } from '../data/cities';
import type { AsrMethod, PrayerId, PrayerOffsets } from '../utils/prayerTimes';
import { getTimeZoneOffsetHours } from '../utils/prayerTimes';

const PRAYER_SETTINGS_KEY = 'jannat_ka_safar_prayer_settings_v1';

export type LocationMode = 'city' | 'gps' | 'custom';

export interface ResolvedLocationMeta {
  area?: string;
  city?: string;
  region?: string;
  country?: string;
  formatted?: string;
  accuracyMeters?: number | null;
}

export interface PrayerLocation {
  mode: LocationMode;
  cityId: string;
  label: string;
  area?: string;
  city?: string;
  region?: string;
  country?: string;
  accuracyMeters?: number | null;
  lat: number;
  lng: number;
  timeZone: string | null;
  manualTzOffset: number;
}

interface StoredPrayerSettings {
  location: PrayerLocation;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}

const DEFAULT_CITY = findCityById('moradabad'); // Moradabad / Zahid Nagar

function formatCityLocation(
  cityName: string,
  region: string,
  country: string,
  area?: string,
): string {
  return [area, cityName, region && region !== cityName ? region : '', country]
    .filter(Boolean)
    .join(', ');
}

const DEFAULT_OFFSETS: PrayerOffsets = {
  fajr: 0,
  dhuhr: 0,
  asr: 0,
  maghrib: 0,
  isha: 0,
};

const DEFAULT_SETTINGS: StoredPrayerSettings = {
  location: {
    mode: 'city',
    cityId: DEFAULT_CITY.id,
    label: formatCityLocation(
      DEFAULT_CITY.name,
      DEFAULT_CITY.region,
      DEFAULT_CITY.country,
      DEFAULT_CITY.area,
    ),
    area: DEFAULT_CITY.area,
    city: DEFAULT_CITY.name,
    region: DEFAULT_CITY.region,
    country: DEFAULT_CITY.country,
    lat: DEFAULT_CITY.lat,
    lng: DEFAULT_CITY.lng,
    timeZone: DEFAULT_CITY.timeZone,
    manualTzOffset: 5.5,
  },
  asrMethod: 'standard',
  offsets: { ...DEFAULT_OFFSETS },
};

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

function loadSettings(): StoredPrayerSettings {
  try {
    const raw = window.localStorage.getItem(PRAYER_SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<StoredPrayerSettings>;
    const loc = parsed.location;
    const rawOffsets = (parsed.offsets ?? {}) as Partial<PrayerOffsets>;

    const parsedMode =
      loc && (loc.mode === 'gps' || loc.mode === 'custom' || loc.mode === 'city')
        ? loc.mode
        : 'city';
    const matchedPreset =
      parsedMode === 'city' && typeof loc?.cityId === 'string'
        ? findCityById(loc.cityId)
        : null;

    const safeLocation: PrayerLocation = loc
      ? {
          mode: parsedMode,
          cityId: typeof loc.cityId === 'string' ? loc.cityId : DEFAULT_CITY.id,
          area: typeof loc.area === 'string' && loc.area.trim() ? loc.area : undefined,
          city:
            typeof loc.city === 'string' && loc.city.trim()
              ? loc.city
              : matchedPreset?.name,
          region:
            typeof loc.region === 'string' && loc.region.trim()
              ? loc.region
              : matchedPreset?.region,
          country:
            typeof loc.country === 'string' && loc.country.trim()
              ? loc.country
              : matchedPreset?.country,
          accuracyMeters:
            typeof loc.accuracyMeters === 'number' && Number.isFinite(loc.accuracyMeters)
              ? Math.round(loc.accuracyMeters)
              : null,
          label:
            matchedPreset && (!loc.region || !loc.city)
              ? formatCityLocation(matchedPreset.name, matchedPreset.region, matchedPreset.country)
              : typeof loc.label === 'string' && loc.label.trim()
                ? loc.label
                : DEFAULT_SETTINGS.location.label,
          lat: clampNumber(loc.lat, -65, 65, DEFAULT_CITY.lat),
          lng: clampNumber(loc.lng, -180, 180, DEFAULT_CITY.lng),
          timeZone: typeof loc.timeZone === 'string' ? loc.timeZone : null,
          manualTzOffset: clampNumber(loc.manualTzOffset, -12, 14, 0),
        }
      : DEFAULT_SETTINGS.location;

    return {
      location: safeLocation,
      asrMethod: parsed.asrMethod === 'hanafi' ? 'hanafi' : 'standard',
      offsets: {
        fajr: Math.round(clampNumber(rawOffsets.fajr, -30, 30, 0)),
        dhuhr: Math.round(clampNumber(rawOffsets.dhuhr, -30, 30, 0)),
        asr: Math.round(clampNumber(rawOffsets.asr, -30, 30, 0)),
        maghrib: Math.round(clampNumber(rawOffsets.maghrib, -30, 30, 0)),
        isha: Math.round(clampNumber(rawOffsets.isha, -30, 30, 0)),
      },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function usePrayerSettings() {
  const [hasPersistedSettings, setHasPersistedSettings] = useState<boolean>(() => {
    try {
      return Boolean(window.localStorage.getItem(PRAYER_SETTINGS_KEY));
    } catch {
      return false;
    }
  });
  const [settings, setSettings] = useState<StoredPrayerSettings>(loadSettings);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRAYER_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  const selectCity = useCallback((cityId: string) => {
    const city = findCityById(cityId);
    setHasPersistedSettings(true);
    setSettings((prev) => ({
      ...prev,
      location: {
        mode: 'city',
        cityId: city.id,
        label: formatCityLocation(city.name, city.region, city.country, city.area),
        area: city.area,
        city: city.name,
        region: city.region,
        country: city.country,
        accuracyMeters: null,
        lat: city.lat,
        lng: city.lng,
        timeZone: city.timeZone,
        manualTzOffset: getTimeZoneOffsetHours(city.timeZone, new Date()),
      },
    }));
  }, []);

  const setGpsLocation = useCallback(
    (lat: number, lng: number, meta?: ResolvedLocationMeta) => {
      const localTzOffset = -new Date().getTimezoneOffset() / 60;
      const localTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
      const formatted =
        meta?.formatted ||
        [meta?.area, meta?.city, meta?.region && meta.region !== meta?.city ? meta.region : '', meta?.country]
          .filter(Boolean)
          .join(', ');

      setSettings((prev) => ({
        ...prev,
        location: {
          mode: 'gps',
          cityId: prev.location.cityId,
          label: formatted || `Live GPS (${lat.toFixed(4)}°, ${lng.toFixed(4)}°)`,
          area: meta?.area || undefined,
          city: meta?.city || undefined,
          region: meta?.region || undefined,
          country: meta?.country || undefined,
          accuracyMeters: meta?.accuracyMeters ?? null,
          lat,
          lng,
          timeZone: localTimeZone,
          manualTzOffset: localTzOffset,
        },
      }));
    },
    [],
  );

  const setCustomCoordinates = useCallback(
    (lat: number, lng: number, tzOffset: number, customLabel?: string) => {
      const cleanLabel = customLabel?.trim();
      setHasPersistedSettings(true);
      setSettings((prev) => ({
        ...prev,
        location: {
          mode: 'custom',
          cityId: prev.location.cityId,
          label: cleanLabel || `Custom (${lat.toFixed(4)}°, ${lng.toFixed(4)}°)`,
          area: undefined,
          city: cleanLabel || undefined,
          region: undefined,
          country: undefined,
          accuracyMeters: null,
          lat: Math.max(-65, Math.min(65, lat)),
          lng: Math.max(-180, Math.min(180, lng)),
          timeZone: null,
          manualTzOffset: Math.max(-12, Math.min(14, tzOffset)),
        },
      }));
    },
    [],
  );

  const setAsrMethod = useCallback((asrMethod: AsrMethod) => {
    setSettings((prev) => ({ ...prev, asrMethod }));
  }, []);

  const adjustPrayerOffset = useCallback((prayerId: PrayerId, delta: number) => {
    setSettings((prev) => {
      const nextValue = Math.max(-30, Math.min(30, prev.offsets[prayerId] + delta));
      return {
        ...prev,
        offsets: {
          ...prev.offsets,
          [prayerId]: nextValue,
        },
      };
    });
  }, []);

  const resetOffsets = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      offsets: { ...DEFAULT_OFFSETS },
    }));
  }, []);

  const resetAll = useCallback(() => {
    setHasPersistedSettings(false);
    setSettings({
      ...DEFAULT_SETTINGS,
      location: { ...DEFAULT_SETTINGS.location },
      offsets: { ...DEFAULT_OFFSETS },
    });
  }, []);

  return {
    location: settings.location,
    asrMethod: settings.asrMethod,
    offsets: settings.offsets,
    hasPersistedSettings,
    selectCity,
    setGpsLocation,
    setCustomCoordinates,
    setAsrMethod,
    adjustPrayerOffset,
    resetOffsets,
    resetAll,
  };
}
