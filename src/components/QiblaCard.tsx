import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Compass, Globe2, MapPin, RefreshCw } from 'lucide-react';
import type { PrayerLocation, ResolvedLocationMeta } from '../hooks/usePrayerSettings';
import { requestLiveGpsFix } from '../utils/liveGeolocation';
import {
  calculateDistanceToKaabaKm,
  calculateQiblaBearing,
  getCardinalDirection,
} from '../utils/qibla';
import { reverseGeocodeCoords } from '../utils/reverseGeocode';
import { LocationFallbackPicker } from './LocationFallbackPicker';

interface QiblaCardProps {
  location: PrayerLocation;
  onSelectCity: (cityId: string) => void;
  onSetGpsLocation: (lat: number, lng: number, meta?: ResolvedLocationMeta) => void;
  onSetCustomCoordinates: (lat: number, lng: number, tzOffset: number, customLabel?: string) => void;
}

type CompassStatus = 'checking' | 'needs-permission' | 'active' | 'unavailable';
type SensorSource = 'webkit' | 'absolute' | 'orientation' | 'none';

interface IOSDeviceOrientationEvent extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface DeviceOrientationConstructorWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

function normalizeDeg(deg: number): number {
  return Math.round(((deg % 360) + 360) % 360);
}

function getScreenOrientationAngle(): number {
  if (typeof window === 'undefined') return 0;
  const screenAngle = window.screen?.orientation?.angle;
  if (typeof screenAngle === 'number' && !Number.isNaN(screenAngle)) {
    return screenAngle;
  }
  const legacyOrientation = (window as Window & { orientation?: number }).orientation;
  return typeof legacyOrientation === 'number' && !Number.isNaN(legacyOrientation)
    ? legacyOrientation
    : 0;
}

function extractCompassReading(
  event: Event,
  listenerKind: 'absolute' | 'orientation',
): { heading: number; source: Exclude<SensorSource, 'none'> } | null {
  const e = event as IOSDeviceOrientationEvent;
  if (typeof e.webkitCompassHeading === 'number' && !Number.isNaN(e.webkitCompassHeading)) {
    return {
      heading: normalizeDeg(e.webkitCompassHeading),
      source: 'webkit',
    };
  }

  if (typeof e.alpha === 'number' && !Number.isNaN(e.alpha)) {
    const screenAngle = getScreenOrientationAngle();
    const computedHeading = normalizeDeg(360 - e.alpha + screenAngle);
    const source: Exclude<SensorSource, 'none'> =
      listenerKind === 'absolute' || e.absolute === true ? 'absolute' : 'orientation';
    return {
      heading: computedHeading,
      source,
    };
  }

  return null;
}

export const QiblaCard: React.FC<QiblaCardProps> = ({
  location,
  onSelectCity,
  onSetGpsLocation,
  onSetCustomCoordinates,
}) => {
  const [heading, setHeading] = useState<number | null>(null);
  const [sensorSource, setSensorSource] = useState<SensorSource>('none');
  const [sensorBlockedMessage, setSensorBlockedMessage] = useState<string | null>(null);
  const [manualHeading, setManualHeading] = useState<number>(0);
  const [compassStatus, setCompassStatus] = useState<CompassStatus>('checking');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [gpsNotice, setGpsNotice] = useState('');
  const [showManualCity, setShowManualCity] = useState(false);

  const cleanupSensorRef = useRef<(() => void) | null>(null);

  const qiblaBearing = calculateQiblaBearing(location.lat, location.lng);
  const cardinal = getCardinalDirection(qiblaBearing);
  const distanceKm = calculateDistanceToKaabaKm(location.lat, location.lng);

  const startSensorListeners = useCallback((showBlockedNoticeOnTimeout: boolean) => {
    cleanupSensorRef.current?.();
    cleanupSensorRef.current = null;

    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setCompassStatus('unavailable');
      setSensorSource('none');
      setHeading(null);
      if (showBlockedNoticeOnTimeout) {
        setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
      }
      return;
    }

    let receivedAny = false;
    let lockedToHighPriority = false;
    setCompassStatus('checking');
    setSensorBlockedMessage(null);

    const onAbsoluteEvent = (event: Event) => {
      const reading = extractCompassReading(event, 'absolute');
      if (!reading) return;
      receivedAny = true;
      lockedToHighPriority = true;
      setHeading(reading.heading);
      setSensorSource(reading.source);
      setCompassStatus('active');
      setSensorBlockedMessage(null);
    };

    const onOrientationEvent = (event: Event) => {
      const reading = extractCompassReading(event, 'orientation');
      if (!reading) return;
      if (lockedToHighPriority && reading.source === 'orientation') return;
      receivedAny = true;
      if (reading.source === 'webkit' || reading.source === 'absolute') {
        lockedToHighPriority = true;
      }
      setHeading(reading.heading);
      setSensorSource(reading.source);
      setCompassStatus('active');
      setSensorBlockedMessage(null);
    };

    try {
      window.addEventListener('deviceorientationabsolute', onAbsoluteEvent, { capture: true });
      window.addEventListener('deviceorientation', onOrientationEvent, { capture: true });
    } catch {
      setCompassStatus('unavailable');
      setSensorSource('none');
      setHeading(null);
      setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (!receivedAny) {
        setCompassStatus('unavailable');
        setSensorSource('none');
        setHeading(null);
        setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
      }
    }, 2000);

    cleanupSensorRef.current = () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('deviceorientationabsolute', onAbsoluteEvent, { capture: true });
      window.removeEventListener('deviceorientation', onOrientationEvent, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setCompassStatus('unavailable');
      setSensorSource('none');
      return;
    }

    const orientationCtor =
      window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;

    if (typeof orientationCtor.requestPermission === 'function') {
      setCompassStatus('needs-permission');
      return;
    }

    startSensorListeners(false);

    return () => {
      cleanupSensorRef.current?.();
      cleanupSensorRef.current = null;
    };
  }, [startSensorListeners]);

  const handleEnableOrTestCompass = async () => {
    setManualHeading(0);
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      setCompassStatus('unavailable');
      setSensorSource('none');
      setHeading(null);
      setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
      return;
    }

    const orientationCtor =
      window.DeviceOrientationEvent as unknown as DeviceOrientationConstructorWithPermission;

    if (typeof orientationCtor.requestPermission === 'function') {
      try {
        const result = await orientationCtor.requestPermission();
        if (result !== 'granted') {
          setCompassStatus('unavailable');
          setSensorSource('none');
          setHeading(null);
          setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
          return;
        }
      } catch {
        setCompassStatus('unavailable');
        setSensorSource('none');
        setHeading(null);
        setSensorBlockedMessage('Sensor events blocked by browser/wrapper');
        return;
      }
    }

    startSensorListeners(true);
  };

  const handleUseGps = () => {
    setGpsStatus('loading');
    setGpsNotice('');

    void (async () => {
      const gpsResult = await requestLiveGpsFix();
      if (!gpsResult.fix) {
        setGpsStatus('error');
        setShowManualCity(true);
        setGpsNotice(
          gpsResult.errorMessage ??
            'Unable to detect live GPS coordinates. Tap Retry GPS or choose your city manually below.',
        );
        return;
      }

      const { lat, lng, accuracyMeters } = gpsResult.fix;
      const geoResult = await reverseGeocodeCoords(lat, lng);
      if (geoResult.data) {
        onSetGpsLocation(lat, lng, {
          ...geoResult.data,
          accuracyMeters,
        });
        setGpsStatus('idle');
        setGpsNotice('');
        setShowManualCity(false);
      } else {
        onSetGpsLocation(lat, lng, { accuracyMeters });
        setGpsStatus('error');
        setGpsNotice(
          geoResult.reason === 'offline'
            ? 'Live GPS coordinates updated, but internet is required to resolve area/city name.'
            : 'Live GPS coordinates updated, though area/city lookup could not complete right now.',
        );
      }
    })();
  };

  const effectiveHeading = heading !== null ? heading : manualHeading;
  const dialRotation = -effectiveHeading;
  const needleRotation = qiblaBearing - effectiveHeading;
  const angularDiff = Math.abs(((qiblaBearing - effectiveHeading + 540) % 360) - 180);
  const isAligned = (heading !== null || manualHeading !== 0) && angularDiff <= 5;
  const isLiveSensor = compassStatus === 'active' && heading !== null;
  const currentModeLabel = isLiveSensor ? 'Live Sensor' : `Static ${qiblaBearing}° Fallback`;
  const rawHeadingLabel = heading !== null ? `${heading}°` : '--°';

  const sourceBadge =
    location.mode === 'gps'
      ? location.accuracyMeters !== null && location.accuracyMeters !== undefined
        ? `Live High-Accuracy GPS (±${location.accuracyMeters.toLocaleString()} m)`
        : 'Live High-Accuracy GPS'
      : location.mode === 'custom'
        ? 'Custom Location Entry'
        : 'Manual City Selection';

  return (
    <section
      aria-labelledby="qibla-heading"
      className="rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold">
            Direction to Makkah
          </p>
          <h2
            id="qibla-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-ink"
          >
            Qibla Compass
          </h2>
          <p className="mt-1 text-xs font-medium text-muted tabular-nums">
            {location.label}
            <span aria-hidden="true" className="mx-1.5 text-gold">
              ·
            </span>
            <span>{distanceKm.toLocaleString()} km to Kaaba</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsStatus === 'loading'}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw
              className={`h-4 w-4 text-gold ${gpsStatus === 'loading' ? 'animate-spin' : ''}`}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{gpsStatus === 'loading' ? 'Detecting GPS…' : 'Refresh Location'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowManualCity((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
          >
            <Globe2 className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{showManualCity ? 'Close Manual' : 'Manual / Search'}</span>
          </button>
        </div>
      </div>

      {/* Resolved Current Location Banner */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-inset px-4 py-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-brand-ink">{sourceBadge}</p>
            <p className="text-sm font-bold text-ink">{location.label}</p>
          </div>
        </div>
        <span className="text-xs font-medium text-muted tabular-nums">
          {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°
        </span>
      </div>

      {gpsNotice && (
        <div
          role="status"
          className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-gold/45 bg-inset px-3.5 py-3 text-xs"
        >
          <p className="font-semibold text-danger">{gpsNotice}</p>
          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsStatus === 'loading'}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand hover:bg-brand-deep disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-gold ${gpsStatus === 'loading' ? 'animate-spin' : ''}`}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Retry GPS</span>
          </button>
        </div>
      )}

      {(showManualCity || gpsStatus === 'error') && (
        <LocationFallbackPicker
          selectedCityId={location.mode === 'city' ? location.cityId : ''}
          defaultLat={location.lat}
          defaultLng={location.lng}
          onSelectPresetCity={(cityId) => {
            onSelectCity(cityId);
            setGpsNotice('');
            setGpsStatus('idle');
            setShowManualCity(false);
          }}
          onApplyCustomLocation={(payload) => {
            const customLabel = [payload.city, payload.region, payload.country]
              .filter(Boolean)
              .join(', ');
            onSetCustomCoordinates(
              payload.lat,
              payload.lng,
              payload.tzOffset,
              customLabel || undefined,
            );
            setGpsNotice('');
            setGpsStatus('idle');
            setShowManualCity(false);
          }}
          onRetryGps={handleUseGps}
          isGpsBusy={gpsStatus === 'loading'}
        />
      )}

      <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Crisp Vector Compass Dial */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center">
          <button
            type="button"
            onClick={() => void handleEnableOrTestCompass()}
            aria-label={`Qibla compass pointing ${qiblaBearing} degrees ${cardinal}. Tap to probe compass sensor.`}
            className="relative h-[236px] w-[236px] rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink"
          >
            <svg
              viewBox="0 0 240 240"
              className="h-full w-full"
              role="img"
              aria-hidden="true"
            >
              {/* Outer Crisp Frame */}
              <circle
                cx="120"
                cy="120"
                r="112"
                fill="var(--jks-inset)"
                stroke="var(--jks-line)"
                strokeWidth="2"
              />
              <circle
                cx="120"
                cy="120"
                r="88"
                fill="var(--jks-card)"
                stroke="var(--jks-line)"
                strokeWidth="1.5"
              />

              {/* Rotating Cardinal Ring */}
              <g
                style={{
                  transform: `rotate(${dialRotation}deg)`,
                  transformOrigin: '120px 120px',
                  transition: 'transform 150ms ease-out',
                }}
              >
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                  <line
                    key={deg}
                    x1="120"
                    y1="14"
                    x2="120"
                    y2={deg % 90 === 0 ? '24' : '20'}
                    stroke={deg === 0 ? 'var(--jks-brand-ink)' : 'var(--jks-gold)'}
                    strokeWidth={deg % 90 === 0 ? '2.5' : '1.5'}
                    strokeOpacity={deg % 90 === 0 ? '1' : '0.55'}
                    transform={`rotate(${deg} 120 120)`}
                  />
                ))}

                <text
                  x="120"
                  y="37"
                  textAnchor="middle"
                  fill="var(--jks-brand-ink)"
                  fontSize="13"
                  fontWeight="700"
                >
                  N
                </text>
                <text
                  x="206"
                  y="125"
                  textAnchor="middle"
                  fill="var(--jks-muted)"
                  fontSize="12"
                  fontWeight="600"
                >
                  E
                </text>
                <text
                  x="120"
                  y="211"
                  textAnchor="middle"
                  fill="var(--jks-muted)"
                  fontSize="12"
                  fontWeight="600"
                >
                  S
                </text>
                <text
                  x="34"
                  y="125"
                  textAnchor="middle"
                  fill="var(--jks-muted)"
                  fontSize="12"
                  fontWeight="600"
                >
                  W
                </text>
              </g>

              {/* Qibla Pointer Needle */}
              <g
                style={{
                  transform: `rotate(${needleRotation}deg)`,
                  transformOrigin: '120px 120px',
                  transition: 'transform 150ms ease-out',
                }}
              >
                <polygon points="120,42 128,120 112,120" fill="var(--jks-brand-ink)" />
                <polygon points="120,184 126,120 114,120" fill="var(--jks-line)" />
                {/* Kaaba Gold Marker at Tip */}
                <rect
                  x="113"
                  y="30"
                  width="14"
                  height="14"
                  rx="2.5"
                  fill="var(--jks-gold)"
                  stroke="var(--jks-brand-deep)"
                  strokeWidth="1.75"
                />
              </g>

              <circle
                cx="120"
                cy="120"
                r="10"
                fill="var(--jks-brand)"
                stroke="var(--jks-gold)"
                strokeWidth="3"
              />
            </svg>
          </button>
        </div>

        {/* Bearing Readout & Sensor Guidance */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl border border-line bg-inset p-4">
            <div className="text-xs font-semibold text-muted">Qibla Bearing</div>
            <div className="mt-1 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-4xl font-bold tracking-tight text-brand-ink">
                {qiblaBearing}°
              </span>
              <span className="text-lg font-bold text-gold">{cardinal}</span>
              <span className="text-xs font-medium text-muted">from True North</span>
            </div>

            {heading !== null && (
              <div className="mt-2 border-t border-line pt-2 text-xs font-medium text-muted tabular-nums">
                Device heading: <strong className="text-ink">{heading}°</strong>
              </div>
            )}
          </div>

          {isAligned && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-xl border border-brand bg-brand px-4 py-3 text-xs font-semibold text-on-brand"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" strokeWidth={2.2} />
              <span>You are facing the Qibla direction.</span>
            </div>
          )}

          {compassStatus === 'needs-permission' && (
            <div className="space-y-2.5 rounded-xl border border-line bg-inset p-4">
              <p className="text-xs leading-relaxed text-muted">
                Allow compass sensor access to rotate the dial live as you turn your phone.
              </p>
              <button
                type="button"
                onClick={() => void handleEnableOrTestCompass()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
              >
                <Compass className="h-4 w-4 text-gold" strokeWidth={2} />
                <span>Enable Live Compass</span>
              </button>
            </div>
          )}

          {compassStatus === 'checking' && (
            <div className="rounded-xl border border-line bg-inset p-4 text-xs font-medium text-muted">
              Listening for live compass orientation events…
            </div>
          )}

          {compassStatus === 'unavailable' && (
            <div className="space-y-3 rounded-xl border border-line bg-inset p-4 text-xs leading-relaxed text-muted">
              <p>
                <strong className="font-semibold text-ink">Compass Guidance:</strong> Hold your
                phone flat and face{' '}
                <strong className="font-semibold text-brand-ink">
                  {qiblaBearing}° {cardinal}
                </strong>{' '}
                from True North, or adjust your facing heading below:
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleEnableOrTestCompass()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>Enable / Retry Compass Sensor</span>
                </button>
              </div>

              {sensorBlockedMessage && (
                <p role="status" className="font-semibold text-danger">
                  {sensorBlockedMessage}
                </p>
              )}

              <div className="border-t border-line pt-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="qibla-manual-heading" className="font-semibold text-ink">
                    Manual Heading Fallback:{' '}
                    <span className="font-mono text-brand-ink tabular-nums">
                      {manualHeading}° ({getCardinalDirection(manualHeading)})
                    </span>
                  </label>
                  {manualHeading !== 0 && (
                    <button
                      type="button"
                      onClick={() => setManualHeading(0)}
                      className="text-[11px] font-semibold text-brand-ink underline underline-offset-2 hover:text-ink cursor-pointer"
                    >
                      Reset 0° N
                    </button>
                  )}
                </div>
                <input
                  id="qibla-manual-heading"
                  type="range"
                  min={0}
                  max={359}
                  value={manualHeading}
                  onChange={(e) => setManualHeading(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--jks-brand)] cursor-pointer"
                />
              </div>
            </div>
          )}

          {compassStatus === 'active' && !isAligned && (
            <p className="text-xs leading-relaxed text-muted">
              Hold your device flat and rotate slowly until the gold Kaaba marker aligns straight
              ahead.
            </p>
          )}

          {/* Compact Compass Sensor Debug & Mode Status Line */}
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 rounded-xl border border-line bg-inset px-4 py-2.5 text-xs tabular-nums"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-muted">
              <span>
                Source: <strong className="font-mono text-ink">{sensorSource}</strong>
              </span>
              <span aria-hidden="true" className="text-gold">
                ·
              </span>
              <span>
                Raw heading: <strong className="font-mono text-ink">{rawHeadingLabel}</strong>
              </span>
            </div>
            <span
              className={`font-bold ${
                isLiveSensor ? 'text-brand-ink' : 'text-gold'
              }`}
            >
              {currentModeLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

