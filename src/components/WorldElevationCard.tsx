import React, { useState } from 'react';
import { Globe2, MapPin, Mountain, RefreshCw, WifiOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { WorldElevationState } from '../hooks/useWorldElevation';
import { LocationFallbackPicker } from './LocationFallbackPicker';

interface WorldElevationCardProps {
  elevation: WorldElevationState;
}

export const WorldElevationCard: React.FC<WorldElevationCardProps> = ({ elevation }) => {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const {
    data,
    status,
    permissionDenied,
    errorMessage,
    detectLocation,
    refresh,
    selectManualCity,
    selectCustomLocation,
  } = elevation;

  const [manualPickerOpen, setManualPickerOpen] = useState(false);

  const showManualSelector =
    manualPickerOpen ||
    permissionDenied ||
    status === 'permission-denied' ||
    status === 'error' ||
    !data;

  const sourceLabel =
    data?.mode === 'gps'
      ? data.accuracyMeters !== null && data.accuracyMeters !== undefined
        ? `Live High-Accuracy GPS (±${data.accuracyMeters.toLocaleString()} m)`
        : 'Live High-Accuracy GPS'
      : data?.mode === 'custom'
        ? 'Custom Location Entry'
        : 'Manual City Selection';

  const primaryLocationTitle = data
    ? [data.area, data.city]
        .filter((part, idx, arr) => Boolean(part) && arr.indexOf(part) === idx)
        .join(', ')
    : '';

  const regionCountrySubtitle = data
    ? [
        data.region && data.region !== data.city ? data.region : '',
        data.country,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return (
    <section
      aria-labelledby="world-elevation-heading"
      className="mt-6 rounded-2xl border border-line bg-card p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
            <Mountain className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
          </span>

          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              {t.elevationKicker}
            </p>
            <h2
              id="world-elevation-heading"
              className="mt-0.5 text-lg font-bold tracking-tight text-ink"
            >
              {t.elevationTitle}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={refresh}
            disabled={status === 'detecting'}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-gold ${status === 'detecting' ? 'animate-spin' : ''}`}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{status === 'detecting' ? 'Detecting GPS…' : 'Refresh Location'}</span>
          </button>

          <button
            type="button"
            onClick={() => setManualPickerOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
          >
            <Globe2 className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{manualPickerOpen ? 'Close Manual' : 'Manual / Search'}</span>
          </button>
        </div>
      </div>

      {status === 'detecting' && !data && (
        <div className="mt-4 rounded-xl border border-line bg-inset px-4 py-4 text-xs font-medium text-muted">
          Requesting high-accuracy live GPS fix &amp; elevation…
        </div>
      )}

      {data && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-line bg-inset p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-brand-ink">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
              <span className="truncate">{sourceLabel}</span>
            </div>
            <p className="mt-1 text-base font-bold text-ink">{primaryLocationTitle}</p>
            {regionCountrySubtitle && (
              <p className="text-xs font-medium text-muted">{regionCountrySubtitle}</p>
            )}
            <p className="mt-1 text-[11px] font-medium text-muted tabular-nums">
              {data.lat.toFixed(4)}°, {data.lng.toFixed(4)}°
            </p>
          </div>

          <div className="rounded-xl border border-line bg-inset p-4">
            <p className="text-[11px] font-semibold text-muted">
              {t.elevationMetersUnit} (MSL)
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-brand-ink tabular-nums">
              {data.elevationMeters !== null
                ? `${data.elevationMeters.toLocaleString()} m`
                : 'Unavailable'}
            </p>
            <p className="text-[11px] text-muted">
              {data.source === 'open-meteo'
                ? t.elevationSourceOpenMeteo
                : data.source === 'device-gps'
                  ? 'Device GPS Altitude Sensor'
                  : t.elevationSourceDataset}
            </p>
          </div>

          <div className="rounded-xl border border-line bg-inset p-4">
            <p className="text-[11px] font-semibold text-muted">
              {t.elevationFeetUnit} (MSL)
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-ink tabular-nums">
              {data.elevationFeet !== null
                ? `${data.elevationFeet.toLocaleString()} ft`
                : 'Unavailable'}
            </p>
            <p className="text-[11px] text-muted tabular-nums">
              Updated {new Date(data.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
      )}

      {!isOnline && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-gold/50 bg-inset px-3.5 py-2.5 text-xs text-muted">
          <WifiOff className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
          <span>{t.elevationOfflineNote}</span>
        </div>
      )}

      {(errorMessage || status === 'permission-denied' || status === 'error') && (
        <div
          role="status"
          className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-gold/45 bg-inset px-3.5 py-3 text-xs"
        >
          <p className="font-semibold text-danger">
            {errorMessage || t.elevationDeniedHint}
          </p>
          <button
            type="button"
            onClick={detectLocation}
            disabled={status === 'detecting'}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand hover:bg-brand-deep disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-gold ${status === 'detecting' ? 'animate-spin' : ''}`}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>Retry GPS</span>
          </button>
        </div>
      )}

      {showManualSelector && (
        <LocationFallbackPicker
          selectedCityId={data?.mode === 'manual' ? data.manualCityId : ''}
          defaultLat={data?.lat ?? 28.8075}
          defaultLng={data?.lng ?? 78.7744}
          onSelectPresetCity={(cityId) => {
            void selectManualCity(cityId);
            setManualPickerOpen(false);
          }}
          onApplyCustomLocation={(payload) => {
            void selectCustomLocation({
              city: payload.city,
              region: payload.region,
              country: payload.country,
              lat: payload.lat,
              lng: payload.lng,
            });
            setManualPickerOpen(false);
          }}
          onRetryGps={detectLocation}
          isGpsBusy={status === 'detecting'}
        />
      )}
    </section>
  );
};
