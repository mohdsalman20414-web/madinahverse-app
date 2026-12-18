import React, { useMemo, useState } from 'react';
import { Globe2, MapPin, Minus, Plus, RefreshCw, SlidersHorizontal } from 'lucide-react';
import type { PrayerLocation, ResolvedLocationMeta } from '../hooks/usePrayerSettings';
import { requestLiveGpsFix } from '../utils/liveGeolocation';
import {
  type AsrMethod,
  type PrayerId,
  type PrayerOffsets,
  computeDailyPrayerTimes,
  findNextPrayerId,
  getTimeZoneOffsetHours,
} from '../utils/prayerTimes';
import { reverseGeocodeCoords } from '../utils/reverseGeocode';
import { LocationFallbackPicker } from './LocationFallbackPicker';

interface PrayerTimesCardProps {
  location: PrayerLocation;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
  onSelectCity: (cityId: string) => void;
  onSetGpsLocation: (lat: number, lng: number, meta?: ResolvedLocationMeta) => void;
  onSetCustomCoordinates: (lat: number, lng: number, tzOffset: number, customLabel?: string) => void;
  onSetAsrMethod: (method: AsrMethod) => void;
  onAdjustOffset: (prayerId: PrayerId, delta: number) => void;
  onResetOffsets: () => void;
}

export const PrayerTimesCard: React.FC<PrayerTimesCardProps> = ({
  location,
  asrMethod,
  offsets,
  onSelectCity,
  onSetGpsLocation,
  onSetCustomCoordinates,
  onSetAsrMethod,
  onAdjustOffset,
  onResetOffsets,
}) => {
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [gpsMessage, setGpsMessage] = useState('');
  const [showManualPicker, setShowManualPicker] = useState(false);
  const [showAdjustments, setShowAdjustments] = useState(false);

  const now = new Date();
  const tzOffsetHours = location.timeZone
    ? getTimeZoneOffsetHours(location.timeZone, now)
    : location.manualTzOffset;

  const prayers = useMemo(
    () =>
      computeDailyPrayerTimes({
        date: now,
        lat: location.lat,
        lng: location.lng,
        timeZoneOffsetHours: tzOffsetHours,
        asrMethod,
        offsets,
      }),
    [now.toDateString(), location.lat, location.lng, tzOffsetHours, asrMethod, offsets],
  );

  const nextPrayerId = findNextPrayerId(prayers, now);
  const hasAnyOffset = Object.values(offsets).some((val) => val !== 0);

  const handleDetectGps = () => {
    setGpsStatus('loading');
    setGpsMessage('');

    void (async () => {
      const gpsResult = await requestLiveGpsFix();
      if (!gpsResult.fix) {
        setGpsStatus('error');
        setGpsMessage(
          gpsResult.errorMessage ??
            'Unable to get live GPS position. Tap Retry GPS or select your location manually below.',
        );
        setShowManualPicker(true);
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
        setGpsMessage('');
        setShowManualPicker(false);
      } else {
        onSetGpsLocation(lat, lng, { accuracyMeters });
        setGpsStatus('error');
        setGpsMessage(
          geoResult.reason === 'offline'
            ? 'Live GPS coordinates updated, but internet is required to resolve area/city name.'
            : 'Live GPS coordinates updated, though area/city lookup could not complete right now.',
        );
      }
    })();
  };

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
      aria-labelledby="prayer-times-heading"
      className="rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold">
            Daily Salah Schedule
          </p>
          <h2
            id="prayer-times-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-ink"
          >
            Prayer Times
          </h2>
          <p className="mt-1 text-xs font-medium text-muted tabular-nums">
            {location.label}
            <span aria-hidden="true" className="mx-1.5 text-gold">
              ·
            </span>
            <span>UTC{tzOffsetHours >= 0 ? `+${tzOffsetHours}` : tzOffsetHours}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDetectGps}
            disabled={gpsStatus === 'loading'}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-deep active:scale-[0.98] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap cursor-pointer"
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
            onClick={() => setShowManualPicker((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
          >
            <Globe2 className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{showManualPicker ? 'Close Manual' : 'Manual / Search'}</span>
          </button>
        </div>
      </div>

      {/* Resolved Current Location Display */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-inset px-4 py-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-brand-ink">{sourceBadge}</p>
            <p className="text-sm font-bold text-ink">{location.label}</p>
          </div>
        </div>
        <div className="text-xs font-medium text-muted tabular-nums">
          {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}° · UTC{tzOffsetHours >= 0 ? `+${tzOffsetHours}` : tzOffsetHours}
        </div>
      </div>

      {gpsMessage && (
        <div
          role="status"
          className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-gold/45 bg-inset px-3.5 py-3 text-xs"
        >
          <p className="font-semibold text-danger">{gpsMessage}</p>
          <button
            type="button"
            onClick={handleDetectGps}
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

      {/* Asr Calculation Toggle */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-muted">Asr Calculation Method</span>
        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-inset p-1 min-w-[210px]">
          <button
            type="button"
            onClick={() => onSetAsrMethod('standard')}
            aria-pressed={asrMethod === 'standard'}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              asrMethod === 'standard'
                ? 'bg-brand text-on-brand'
                : 'text-muted hover:text-ink'
            }`}
          >
            Standard
          </button>
          <button
            type="button"
            onClick={() => onSetAsrMethod('hanafi')}
            aria-pressed={asrMethod === 'hanafi'}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              asrMethod === 'hanafi'
                ? 'bg-brand text-on-brand'
                : 'text-muted hover:text-ink'
            }`}
          >
            Hanafi
          </button>
        </div>
      </div>

      {(showManualPicker || gpsStatus === 'error') && (
        <LocationFallbackPicker
          selectedCityId={location.mode === 'city' ? location.cityId : ''}
          showUtcOffset
          defaultLat={location.lat}
          defaultLng={location.lng}
          defaultTzOffset={tzOffsetHours}
          onSelectPresetCity={(cityId) => {
            onSelectCity(cityId);
            setGpsMessage('');
            setGpsStatus('idle');
            setShowManualPicker(false);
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
            setGpsMessage('');
            setGpsStatus('idle');
            setShowManualPicker(false);
          }}
          onRetryGps={handleDetectGps}
          isGpsBusy={gpsStatus === 'loading'}
        />
      )}

      {/* Five Daily Prayer Rows */}
      <div className="mt-5 divide-y divide-line border-t border-b border-line">
        {prayers.map((prayer) => {
          const isNext = prayer.id === nextPrayerId;
          const offset = offsets[prayer.id];

          return (
            <div
              key={prayer.id}
              className={`flex min-h-[60px] items-center justify-between gap-3 px-3 py-3 transition-colors ${
                isNext ? 'bg-tint' : ''
              }`}
            >
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span
                  className={`text-base font-bold tracking-tight ${
                    isNext ? 'text-brand-ink' : 'text-ink'
                  }`}
                >
                  {prayer.name}
                </span>
                <span
                  lang="ar"
                  dir="rtl"
                  className="font-arabic text-lg leading-none text-brand-ink"
                >
                  {prayer.arabic}
                </span>
                {isNext && (
                  <span className="text-xs font-semibold text-gold">
                    · Next
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {showAdjustments && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onAdjustOffset(prayer.id, -1)}
                      aria-label={`Subtract 1 minute from ${prayer.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-inset text-ink hover:border-brand-ink cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <span className="w-10 text-center text-xs font-semibold text-muted tabular-nums">
                      {offset > 0 ? `+${offset}m` : `${offset}m`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAdjustOffset(prayer.id, 1)}
                      aria-label={`Add 1 minute to ${prayer.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-inset text-ink hover:border-brand-ink cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                )}

                <span
                  className={`text-base font-bold tabular-nums whitespace-nowrap ${
                    isNext ? 'text-brand-ink' : 'text-ink'
                  }`}
                >
                  {prayer.formatted}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Manual Minute Adjustment Toggle */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setShowAdjustments((prev) => !prev)}
          aria-expanded={showAdjustments}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
          <span>{showAdjustments ? 'Done Adjusting' : 'Adjust Minutes'}</span>
        </button>

        {hasAnyOffset && (
          <button
            type="button"
            onClick={onResetOffsets}
            className="min-h-[44px] px-3 text-xs font-semibold text-muted underline-offset-4 hover:text-ink hover:underline cursor-pointer"
          >
            Reset Adjustments
          </button>
        )}
      </div>
    </section>
  );
};
