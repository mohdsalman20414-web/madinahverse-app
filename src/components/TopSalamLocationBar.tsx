import React, { useState } from 'react';
import { Globe2, MapPin, Mountain, RefreshCw, WifiOff } from 'lucide-react';
import type { WorldElevationState } from '../hooks/useWorldElevation';
import { LocationFallbackPicker } from './LocationFallbackPicker';

interface TopSalamLocationBarProps {
  elevation: WorldElevationState;
  isOnline: boolean;
}

function formatFullLocation(data: NonNullable<WorldElevationState['data']>): string {
  const parts = [data.area, data.city, data.region, data.country]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part));

  const deduped: string[] = [];
  for (const part of parts) {
    if (!deduped.some((existing) => existing.toLowerCase() === part.toLowerCase())) {
      deduped.push(part);
    }
  }
  return deduped.join(', ');
}

export const TopSalamLocationBar: React.FC<TopSalamLocationBarProps> = ({
  elevation,
  isOnline,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const {
    data,
    status,
    errorMessage,
    detectLocation,
    refresh,
    selectManualCity,
    selectCustomLocation,
  } = elevation;

  const isDetecting = status === 'detecting';
  const hasIssue = status === 'permission-denied' || status === 'error';

  const statusText = (() => {
    if (isDetecting && data) return 'Updating GPS…';
    if (!isOnline) return 'Offline';
    if (data?.mode === 'gps') {
      return data.accuracyMeters !== null && data.accuracyMeters !== undefined
        ? `Live GPS (±${data.accuracyMeters.toLocaleString()} m)`
        : 'Live GPS';
    }
    if (data?.mode === 'custom') return 'Custom Coordinates';
    return 'Manual Selection';
  })();

  return (
    <div
      role="region"
      aria-label="Current location and elevation"
      className="mt-3 rounded-xl border border-line bg-card px-3.5 py-2.5"
    >
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-inset text-gold">
            <MapPin className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            {data ? (
              <>
                <p className="text-xs font-bold leading-snug text-ink sm:text-[13px]">
                  {formatFullLocation(data)}
                </p>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1 font-bold text-brand-ink">
                    <Mountain className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {data.elevationMeters !== null && data.elevationFeet !== null
                        ? `${data.elevationMeters.toLocaleString()} m (${data.elevationFeet.toLocaleString()} ft) MSL`
                        : 'Elevation unavailable'}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-gold">
                    ·
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      !isOnline
                        ? 'text-danger'
                        : isDetecting
                          ? 'text-gold'
                          : 'text-muted'
                    }`}
                  >
                    {!isOnline && <WifiOff className="h-3 w-3 shrink-0" strokeWidth={2} aria-hidden="true" />}
                    <span>{statusText}</span>
                  </span>
                </div>
              </>
            ) : (
              <div>
                <p
                  className={`text-xs font-semibold leading-snug ${
                    hasIssue || !isOnline ? 'text-danger' : 'text-muted'
                  }`}
                >
                  {isDetecting
                    ? 'Detecting live GPS location & elevation…'
                    : !isOnline
                      ? 'Offline — tap Choose to select a city with verified elevation.'
                      : errorMessage ||
                        'Location unavailable — tap Refresh GPS or Choose city manually.'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={refresh}
            disabled={isDetecting}
            title="Refresh live GPS location and elevation"
            aria-label="Refresh location and elevation"
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-gold ${isDetecting ? 'animate-spin' : ''}`}
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span>{isDetecting ? 'Detecting…' : 'Refresh'}</span>
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((prev) => !prev)}
            aria-expanded={pickerOpen}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
          >
            <Globe2 className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{pickerOpen ? 'Close' : 'Choose'}</span>
          </button>
        </div>
      </div>

      {data && errorMessage && (
        <p role="status" className="mt-1.5 text-[11px] font-semibold text-danger">
          {errorMessage}
        </p>
      )}

      {pickerOpen && (
        <LocationFallbackPicker
          selectedCityId={data?.mode === 'manual' ? data.manualCityId : ''}
          defaultLat={data?.lat ?? 28.8075}
          defaultLng={data?.lng ?? 78.7744}
          onSelectPresetCity={(cityId) => {
            void selectManualCity(cityId);
            setPickerOpen(false);
          }}
          onApplyCustomLocation={(payload) => {
            void selectCustomLocation({
              city: payload.city,
              region: payload.region,
              country: payload.country,
              lat: payload.lat,
              lng: payload.lng,
            });
            setPickerOpen(false);
          }}
          onRetryGps={detectLocation}
          isGpsBusy={isDetecting}
        />
      )}
    </div>
  );
};
