import { useCallback, useEffect, useRef, useState } from 'react';
import { CITY_PRESETS, type CityPreset, findCityById } from '../data/cities';
import {
  HIGH_ACCURACY_GPS_OPTIONS,
  requestLiveGpsFix,
} from '../utils/liveGeolocation';
import { reverseGeocodeCoords } from '../utils/reverseGeocode';

const ELEVATION_STORAGE_KEY = 'jannat_ka_safar_world_elevation_v2';
const LEGACY_ELEVATION_STORAGE_KEY = 'jannat_ka_safar_world_elevation_v1';

export type ElevationSourceType = 'open-meteo' | 'verified-dataset' | 'device-gps' | 'custom-entry';

export interface WorldElevationData {
  area?: string;
  city: string;
  region?: string;
  country: string;
  lat: number;
  lng: number;
  accuracyMeters?: number | null;
  elevationMeters: number | null;
  elevationFeet: number | null;
  mode: 'gps' | 'manual' | 'custom';
  manualCityId?: string;
  source: ElevationSourceType;
  updatedAt: string;
}

export type ElevationStatus =
  | 'detecting'
  | 'ready'
  | 'permission-denied'
  | 'error';

export interface CustomLocationInput {
  city: string;
  area?: string;
  region?: string;
  country?: string;
  lat: number;
  lng: number;
}

function toFeet(meters: number): number {
  return Math.round(meters * 3.28084);
}

function loadCachedElevation(): WorldElevationData | null {
  try {
    // Clear legacy v1 coarse cache so stale coarse city fixes are replaced by high-accuracy GPS
    window.localStorage.removeItem(LEGACY_ELEVATION_STORAGE_KEY);
    const raw = window.localStorage.getItem(ELEVATION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<WorldElevationData>;
    if (
      typeof parsed.city === 'string' &&
      typeof parsed.country === 'string' &&
      typeof parsed.lat === 'number' &&
      typeof parsed.lng === 'number'
    ) {
      const meters =
        typeof parsed.elevationMeters === 'number' && Number.isFinite(parsed.elevationMeters)
          ? Math.round(parsed.elevationMeters)
          : null;

      return {
        area: typeof parsed.area === 'string' && parsed.area.trim() ? parsed.area : undefined,
        city: parsed.city,
        region: typeof parsed.region === 'string' && parsed.region.trim() ? parsed.region : undefined,
        country: parsed.country,
        lat: parsed.lat,
        lng: parsed.lng,
        accuracyMeters:
          typeof parsed.accuracyMeters === 'number' && Number.isFinite(parsed.accuracyMeters)
            ? Math.round(parsed.accuracyMeters)
            : null,
        elevationMeters: meters,
        elevationFeet: meters !== null ? toFeet(meters) : null,
        mode:
          parsed.mode === 'manual' || parsed.mode === 'custom' || parsed.mode === 'gps'
            ? parsed.mode
            : 'gps',
        manualCityId: typeof parsed.manualCityId === 'string' ? parsed.manualCityId : undefined,
        source:
          parsed.source === 'open-meteo' ||
          parsed.source === 'device-gps' ||
          parsed.source === 'custom-entry'
            ? parsed.source
            : 'verified-dataset',
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchOpenMeteoElevation(lat: number, lng: number): Promise<number | null> {
  const url = `https://api.open-meteo.com/v1/elevation?latitude=${lat.toFixed(5)}&longitude=${lng.toFixed(5)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return null;
  const json = (await res.json()) as { elevation?: unknown };
  if (Array.isArray(json.elevation) && typeof json.elevation[0] === 'number') {
    return Math.round(json.elevation[0]);
  }
  return null;
}

const MORADABAD_FALLBACK_CITY = findCityById('moradabad');

const DEFAULT_MORADABAD_FALLBACK: WorldElevationData = {
  area: MORADABAD_FALLBACK_CITY.area || 'Zahid Nagar',
  city: MORADABAD_FALLBACK_CITY.name,
  region: MORADABAD_FALLBACK_CITY.region,
  country: MORADABAD_FALLBACK_CITY.country,
  lat: 28.8075,
  lng: 78.7744,
  accuracyMeters: null,
  elevationMeters: MORADABAD_FALLBACK_CITY.elevationMeters,
  elevationFeet: toFeet(MORADABAD_FALLBACK_CITY.elevationMeters),
  mode: 'manual',
  manualCityId: MORADABAD_FALLBACK_CITY.id,
  source: 'verified-dataset',
  updatedAt: new Date(0).toISOString(),
};

export function useWorldElevation(isOnline: boolean) {
  const cached = loadCachedElevation();
  const [data, setData] = useState<WorldElevationData | null>(
    () => cached ?? { ...DEFAULT_MORADABAD_FALLBACK, updatedAt: new Date().toISOString() },
  );
  const [status, setStatus] = useState<ElevationStatus>(cached ? 'ready' : 'detecting');
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const lastCoordsRef = useRef<{ lat: number; lng: number; accuracy: number | null } | null>(
    cached
      ? { lat: cached.lat, lng: cached.lng, accuracy: cached.accuracyMeters ?? null }
      : null,
  );
  const requestSeqRef = useRef(0);

  const saveAndSet = useCallback((nextData: WorldElevationData) => {
    setData(nextData);
    setStatus('ready');
    setErrorMessage(null);
    lastCoordsRef.current = {
      lat: nextData.lat,
      lng: nextData.lng,
      accuracy: nextData.accuracyMeters ?? null,
    };
    try {
      window.localStorage.setItem(ELEVATION_STORAGE_KEY, JSON.stringify(nextData));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const resolveGpsCoords = useCallback(
    async (
      lat: number,
      lng: number,
      deviceAltitude: number | null,
      accuracyMeters: number | null,
      seq: number,
    ) => {
      if (!isOnline) {
        if (seq !== requestSeqRef.current) return;
        const meters =
          deviceAltitude !== null && Number.isFinite(deviceAltitude)
            ? Math.round(deviceAltitude)
            : null;
        saveAndSet({
          city: `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`,
          country: 'Offline GPS Fix',
          lat,
          lng,
          accuracyMeters,
          elevationMeters: meters,
          elevationFeet: meters !== null ? toFeet(meters) : null,
          mode: 'gps',
          source: 'device-gps',
          updatedAt: new Date().toISOString(),
        });
        setErrorMessage(
          'Live GPS coordinates updated, but internet is required to resolve area/city name and sea-level elevation.',
        );
        return;
      }

      try {
        const [demMeters, geoResult] = await Promise.all([
          fetchOpenMeteoElevation(lat, lng),
          reverseGeocodeCoords(lat, lng),
        ]);

        if (seq !== requestSeqRef.current) return;

        const finalMeters =
          demMeters !== null
            ? demMeters
            : deviceAltitude !== null && Number.isFinite(deviceAltitude)
              ? Math.round(deviceAltitude)
              : null;

        const geo = geoResult.data;
        saveAndSet({
          area: geo?.area || undefined,
          city: geo?.city ?? `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`,
          region: geo?.region || undefined,
          country: geo?.country || 'GPS Coordinates',
          lat,
          lng,
          accuracyMeters,
          elevationMeters: finalMeters,
          elevationFeet: finalMeters !== null ? toFeet(finalMeters) : null,
          mode: 'gps',
          source: demMeters !== null ? 'open-meteo' : 'device-gps',
          updatedAt: new Date().toISOString(),
        });

        if (!geo) {
          setErrorMessage(
            'Live GPS coordinates updated, though address lookup could not resolve the street/city name right now.',
          );
        }
      } catch {
        if (seq !== requestSeqRef.current) return;
        setStatus('error');
        setErrorMessage(
          'Live GPS fix succeeded, but network lookup failed. Tap Retry GPS or choose a location manually.',
        );
      }
    },
    [isOnline, saveAndSet],
  );

  const detectLocation = useCallback(() => {
    const seq = ++requestSeqRef.current;
    setStatus('detecting');
    setErrorMessage(null);

    void requestLiveGpsFix().then((result) => {
      if (seq !== requestSeqRef.current) return;
      if (!result.fix) {
        if (result.errorCode === 'permission-denied' || result.errorCode === 'unsupported') {
          setPermissionDenied(true);
          setStatus('permission-denied');
        } else {
          setPermissionDenied(false);
          setStatus('error');
        }
        setErrorMessage(result.errorMessage ?? 'Unable to get live GPS location.');
        return;
      }

      setPermissionDenied(false);
      void resolveGpsCoords(
        result.fix.lat,
        result.fix.lng,
        result.fix.altitude,
        result.fix.accuracyMeters,
        seq,
      );
    });
  }, [resolveGpsCoords]);

  const selectManualCity = useCallback(
    async (cityId: string) => {
      const seq = ++requestSeqRef.current;
      const city: CityPreset = findCityById(cityId);
      setStatus('detecting');
      setErrorMessage(null);

      if (isOnline) {
        try {
          const liveMeters = await fetchOpenMeteoElevation(city.lat, city.lng);
          if (seq !== requestSeqRef.current) return;
          if (liveMeters !== null) {
            saveAndSet({
              area: city.area,
              city: city.name,
              region: city.region,
              country: city.country,
              lat: city.lat,
              lng: city.lng,
              accuracyMeters: null,
              elevationMeters: liveMeters,
              elevationFeet: toFeet(liveMeters),
              mode: 'manual',
              manualCityId: city.id,
              source: 'open-meteo',
              updatedAt: new Date().toISOString(),
            });
            return;
          }
        } catch {
          // Fall back cleanly to verified geographical dataset entry
        }
      }

      if (seq !== requestSeqRef.current) return;
      saveAndSet({
        area: city.area,
        city: city.name,
        region: city.region,
        country: city.country,
        lat: city.lat,
        lng: city.lng,
        accuracyMeters: null,
        elevationMeters: city.elevationMeters,
        elevationFeet: toFeet(city.elevationMeters),
        mode: 'manual',
        manualCityId: city.id,
        source: 'verified-dataset',
        updatedAt: new Date().toISOString(),
      });
    },
    [isOnline, saveAndSet],
  );

  const selectCustomLocation = useCallback(
    async (input: CustomLocationInput) => {
      const seq = ++requestSeqRef.current;
      const lat = Math.max(-65, Math.min(65, input.lat));
      const lng = Math.max(-180, Math.min(180, input.lng));
      setStatus('detecting');
      setErrorMessage(null);

      let meters: number | null = null;
      let resolvedCity = input.city.trim();
      let resolvedArea = input.area?.trim() || undefined;
      let resolvedRegion = input.region?.trim() || undefined;
      let resolvedCountry = input.country?.trim() || 'Custom Coordinates';

      if (isOnline) {
        const [liveMeters, geoResult] = await Promise.all([
          fetchOpenMeteoElevation(lat, lng).catch(() => null),
          !resolvedCity ? reverseGeocodeCoords(lat, lng) : Promise.resolve({ data: null }),
        ]);
        if (seq !== requestSeqRef.current) return;
        meters = liveMeters;
        if (geoResult.data) {
          resolvedCity = geoResult.data.city;
          resolvedArea = geoResult.data.area || undefined;
          resolvedRegion = geoResult.data.region || undefined;
          resolvedCountry = geoResult.data.country || resolvedCountry;
        }
      }

      if (!resolvedCity) {
        resolvedCity = `${lat.toFixed(4)}°, ${lng.toFixed(4)}°`;
      }

      saveAndSet({
        area: resolvedArea,
        city: resolvedCity,
        region: resolvedRegion,
        country: resolvedCountry,
        lat,
        lng,
        accuracyMeters: null,
        elevationMeters: meters,
        elevationFeet: meters !== null ? toFeet(meters) : null,
        mode: 'custom',
        source: meters !== null ? 'open-meteo' : 'custom-entry',
        updatedAt: new Date().toISOString(),
      });
    },
    [isOnline, saveAndSet],
  );

  // Refresh Location always fetches fresh high-accuracy GPS without reusing stale cached city
  const refresh = useCallback(() => {
    detectLocation();
  }, [detectLocation]);

  // Automatic high-accuracy GPS detection on mount + live watchPosition refinement
  useEffect(() => {
    if (cached && (cached.mode === 'manual' || cached.mode === 'custom')) {
      return;
    }

    let watchId: number | null = null;
    let cancelled = false;

    const startWatching = () => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) return;
      watchId = navigator.geolocation.watchPosition(
        (pos) => {
          if (cancelled) return;
          const prev = lastCoordsRef.current;
          const newAcc =
            typeof pos.coords.accuracy === 'number' && Number.isFinite(pos.coords.accuracy)
              ? Math.round(pos.coords.accuracy)
              : null;

          const movedEnough =
            !prev ||
            Math.abs(pos.coords.latitude - prev.lat) > 0.002 ||
            Math.abs(pos.coords.longitude - prev.lng) > 0.002;

          const muchBetterAccuracy =
            prev !== null &&
            newAcc !== null &&
            (prev.accuracy === null || newAcc < prev.accuracy * 0.5);

          if (movedEnough || muchBetterAccuracy) {
            const seq = ++requestSeqRef.current;
            void resolveGpsCoords(
              pos.coords.latitude,
              pos.coords.longitude,
              typeof pos.coords.altitude === 'number' && Number.isFinite(pos.coords.altitude)
                ? pos.coords.altitude
                : null,
              newAcc,
              seq,
            );
          }
        },
        () => {
          // Errors surfaced cleanly by getCurrentPosition
        },
        HIGH_ACCURACY_GPS_OPTIONS,
      );
    };

    const init = async () => {
      if (typeof navigator === 'undefined' || !navigator.geolocation) {
        setPermissionDenied(true);
        setStatus('permission-denied');
        setErrorMessage(
          'Geolocation is not supported in this browser. Select your location manually below.',
        );
        return;
      }

      if (navigator.permissions && navigator.permissions.query) {
        try {
          const perm = await navigator.permissions.query({ name: 'geolocation' });
          if (cancelled) return;
          if (perm.state === 'denied') {
            setPermissionDenied(true);
            setStatus(data ? 'ready' : 'permission-denied');
            setErrorMessage(
              'Location permission is denied. Allow access and tap Retry GPS, or choose your location manually.',
            );
            return;
          }
        } catch {
          // Permissions API unavailable; fall through cleanly
        }
      }

      detectLocation();
      startWatching();
    };

    void init();

    return () => {
      cancelled = true;
      if (watchId !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    data,
    status,
    permissionDenied,
    errorMessage,
    cities: CITY_PRESETS,
    detectLocation,
    refresh,
    selectManualCity,
    selectCustomLocation,
  };
}

export type WorldElevationState = ReturnType<typeof useWorldElevation>;
