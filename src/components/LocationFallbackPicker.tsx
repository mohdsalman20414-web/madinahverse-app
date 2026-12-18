import React, { useMemo, useState } from 'react';
import { Globe2, MapPin, RefreshCw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CITY_PRESETS, QUICK_LOCATION_PRESET_IDS } from '../data/cities';
import { type SearchedPlaceResult, searchPlacesWorldwide } from '../utils/reverseGeocode';

export interface CustomManualLocationPayload {
  city: string;
  region?: string;
  country?: string;
  lat: number;
  lng: number;
  tzOffset: number;
}

interface LocationFallbackPickerProps {
  selectedCityId?: string;
  showUtcOffset?: boolean;
  defaultLat: number;
  defaultLng: number;
  defaultTzOffset?: number;
  onSelectPresetCity: (cityId: string) => void;
  onApplyCustomLocation: (payload: CustomManualLocationPayload) => void;
  onRetryGps?: () => void;
  isGpsBusy?: boolean;
}

export const LocationFallbackPicker: React.FC<LocationFallbackPickerProps> = ({
  selectedCityId = '',
  showUtcOffset = false,
  defaultLat,
  defaultLng,
  defaultTzOffset = 5.5,
  onSelectPresetCity,
  onApplyCustomLocation,
  onRetryGps,
  isGpsBusy = false,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [worldResults, setWorldResults] = useState<SearchedPlaceResult[]>([]);
  const [worldSearchBusy, setWorldSearchBusy] = useState(false);
  const [worldSearchNote, setWorldSearchNote] = useState('');
  const [showCustomEntry, setShowCustomEntry] = useState(false);

  const [customCity, setCustomCity] = useState('');
  const [customRegionCountry, setCustomRegionCountry] = useState('');
  const [draftLat, setDraftLat] = useState(String(defaultLat.toFixed(4)));
  const [draftLng, setDraftLng] = useState(String(defaultLng.toFixed(4)));
  const [draftTz, setDraftTz] = useState(String(defaultTzOffset));
  const [customError, setCustomError] = useState('');

  const quickPresets = useMemo(
    () =>
      QUICK_LOCATION_PRESET_IDS.map((id) => CITY_PRESETS.find((c) => c.id === id)).filter(
        (c): c is NonNullable<typeof c> => Boolean(c),
      ),
    [],
  );

  const countries = useMemo(
    () => Array.from(new Set(CITY_PRESETS.map((c) => c.country))).sort(),
    [],
  );

  const filteredCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CITY_PRESETS.filter((city) => {
      if (selectedCountry !== 'ALL' && city.country !== selectedCountry) {
        return false;
      }
      if (!q) return true;
      return `${city.name} ${city.region} ${city.country}`.toLowerCase().includes(q);
    });
  }, [searchQuery, selectedCountry]);

  const handleWorldwideSearch = () => {
    const q = searchQuery.trim();
    if (!q) {
      setWorldResults([]);
      setWorldSearchNote('');
      return;
    }

    setWorldSearchBusy(true);
    setWorldSearchNote('');
    void (async () => {
      const response = await searchPlacesWorldwide(q);
      setWorldSearchBusy(false);
      setWorldResults(response.results);
      if (response.results.length === 0) {
        setWorldSearchNote(
          response.reason === 'offline'
            ? 'Internet is required to search worldwide mohallas/towns outside the offline preset list.'
            : 'No worldwide matches found. Try a broader town or city name.',
        );
      }
    })();
  };

  const handlePickWorldResult = (item: SearchedPlaceResult) => {
    const cityWithArea =
      item.area && item.area.toLowerCase() !== item.city.toLowerCase()
        ? `${item.area}, ${item.city}`
        : item.city;

    onApplyCustomLocation({
      city: cityWithArea,
      region: item.region || undefined,
      country: item.country || undefined,
      lat: item.lat,
      lng: item.lng,
      tzOffset: item.tzOffsetEstimate,
    });
    setWorldResults([]);
    setWorldSearchNote('');
  };

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = Number.parseFloat(draftLat);
    const lng = Number.parseFloat(draftLng);
    const tz = Number.parseFloat(draftTz);
    if (
      !Number.isFinite(lat) ||
      lat < -65 ||
      lat > 65 ||
      !Number.isFinite(lng) ||
      lng < -180 ||
      lng > 180
    ) {
      setCustomError('Enter valid latitude (-65 to 65) and longitude (-180 to 180).');
      return;
    }
    if (showUtcOffset && (!Number.isFinite(tz) || tz < -12 || tz > 14)) {
      setCustomError('Enter a valid UTC offset between -12 and +14.');
      return;
    }

    setCustomError('');
    const regionParts = customRegionCountry
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onApplyCustomLocation({
      city: customCity.trim(),
      region: regionParts[0],
      country: regionParts.slice(1).join(', ') || undefined,
      lat,
      lng,
      tzOffset: Number.isFinite(tz) ? tz : defaultTzOffset,
    });
    setShowCustomEntry(false);
  };

  return (
    <div className="mt-4 space-y-4 rounded-xl border border-line bg-inset p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Globe2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          <span className="text-xs font-bold text-ink">
            Worldwide City &amp; Mohalla Search, Country Filter &amp; Custom Coordinates
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onRetryGps && (
            <button
              type="button"
              onClick={onRetryGps}
              disabled={isGpsBusy}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-on-brand hover:bg-brand-deep disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-gold ${isGpsBusy ? 'animate-spin' : ''}`}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{isGpsBusy ? 'Detecting…' : 'Retry GPS'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setDraftLat(String(defaultLat.toFixed(4)));
              setDraftLng(String(defaultLng.toFixed(4)));
              setDraftTz(String(defaultTzOffset));
              setShowCustomEntry((prev) => !prev);
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{showCustomEntry ? 'Hide Custom Entry' : 'Custom City / Coords'}</span>
          </button>
        </div>
      </div>

      {/* Quick Presets */}
      <div>
        <p className="text-[11px] font-semibold text-muted">Quick City Presets</p>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {quickPresets.map((city) => {
            const isSelected = selectedCityId === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectPresetCity(city.id)}
                className={`min-h-[38px] rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-card text-ink hover:border-brand-ink'
                }`}
              >
                <span className="block truncate">{city.name}</span>
                <span
                  className={`block truncate text-[10px] font-medium ${
                    isSelected ? 'text-on-brand/80' : 'text-muted'
                  }`}
                >
                  {city.region}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Worldwide Search + Country/City Selector */}
      <div className="space-y-2.5">
        <label htmlFor="manual-city-search" className="block text-[11px] font-semibold text-muted">
          Search Any City, Town, Mohalla or Country
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="manual-city-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleWorldwideSearch();
                }
              }}
              placeholder="Search Zahid Nagar, Moradabad, Deoband, Makkah..."
              className="min-h-[42px] w-full rounded-xl border border-line bg-card pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setWorldResults([]);
                  setWorldSearchNote('');
                }}
                aria-label="Clear city search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleWorldwideSearch}
            disabled={worldSearchBusy || !searchQuery.trim()}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center rounded-xl bg-brand px-4 text-xs font-semibold text-on-brand hover:bg-brand-deep disabled:opacity-50 cursor-pointer"
          >
            {worldSearchBusy ? 'Finding…' : 'Find'}
          </button>
        </div>

        {worldSearchNote && (
          <p role="status" className="text-xs font-medium text-danger">
            {worldSearchNote}
          </p>
        )}

        {worldResults.length > 0 && (
          <div className="space-y-1.5 rounded-xl border border-gold/45 bg-card p-2.5">
            <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-gold">
              Worldwide Matches — Tap to Apply
            </p>
            <div className="divide-y divide-line">
              {worldResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handlePickWorldResult(item)}
                  className="flex min-h-[42px] w-full items-center justify-between gap-2 px-2 py-2 text-start text-xs transition-colors hover:bg-inset cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0 font-semibold text-ink">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                    <span className="truncate">{item.formatted}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted tabular-nums">
                    {item.lat.toFixed(2)}°, {item.lng.toFixed(2)}°
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <select
            aria-label="Filter by country"
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-line bg-card px-3 py-2 text-xs font-semibold text-ink focus:border-brand-ink focus:outline-none"
          >
            <option value="ALL">All Countries ({CITY_PRESETS.length} cities)</option>
            {countries.map((countryName) => (
              <option key={countryName} value={countryName}>
                {countryName}
              </option>
            ))}
          </select>

          <select
            aria-label="Select matching city"
            value={selectedCityId}
            onChange={(e) => {
              if (e.target.value) {
                onSelectPresetCity(e.target.value);
              }
            }}
            className="min-h-[44px] w-full rounded-xl border border-line bg-card px-3 py-2 text-xs font-semibold text-ink focus:border-brand-ink focus:outline-none"
          >
            <option value="">
              -- Choose from {filteredCities.length} matching cities --
            </option>
            {filteredCities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.name}, {city.region}, {city.country}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Custom City / Coordinates Entry */}
      {showCustomEntry && (
        <form
          onSubmit={handleSubmitCustom}
          className="space-y-3 border-t border-line pt-3"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="custom-loc-city" className="block text-xs font-semibold text-muted">
                Area / City Name (Optional)
              </label>
              <input
                id="custom-loc-city"
                type="text"
                value={customCity}
                onChange={(e) => setCustomCity(e.target.value)}
                placeholder="e.g. Zahid Nagar, Moradabad"
                className="mt-1 min-h-[40px] w-full rounded-lg border border-line bg-card px-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="custom-loc-region" className="block text-xs font-semibold text-muted">
                State, Country (Optional)
              </label>
              <input
                id="custom-loc-region"
                type="text"
                value={customRegionCountry}
                onChange={(e) => setCustomRegionCountry(e.target.value)}
                placeholder="e.g. Uttar Pradesh, India"
                className="mt-1 min-h-[40px] w-full rounded-lg border border-line bg-card px-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
              />
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-3 ${showUtcOffset ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
            <div>
              <label htmlFor="custom-loc-lat" className="block text-xs font-semibold text-muted">
                Latitude
              </label>
              <input
                id="custom-loc-lat"
                type="number"
                step="any"
                min={-65}
                max={65}
                value={draftLat}
                onChange={(e) => setDraftLat(e.target.value)}
                required
                className="mt-1 min-h-[40px] w-full rounded-lg border border-line bg-card px-2.5 text-sm font-semibold text-ink tabular-nums focus:border-brand-ink focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="custom-loc-lng" className="block text-xs font-semibold text-muted">
                Longitude
              </label>
              <input
                id="custom-loc-lng"
                type="number"
                step="any"
                min={-180}
                max={180}
                value={draftLng}
                onChange={(e) => setDraftLng(e.target.value)}
                required
                className="mt-1 min-h-[40px] w-full rounded-lg border border-line bg-card px-2.5 text-sm font-semibold text-ink tabular-nums focus:border-brand-ink focus:outline-none"
              />
            </div>

            {showUtcOffset && (
              <div>
                <label htmlFor="custom-loc-tz" className="block text-xs font-semibold text-muted">
                  UTC Offset (hrs)
                </label>
                <input
                  id="custom-loc-tz"
                  type="number"
                  step="0.5"
                  min={-12}
                  max={14}
                  value={draftTz}
                  onChange={(e) => setDraftTz(e.target.value)}
                  className="mt-1 min-h-[40px] w-full rounded-lg border border-line bg-card px-2.5 text-sm font-semibold text-ink tabular-nums focus:border-brand-ink focus:outline-none"
                />
              </div>
            )}

            <div className="flex items-end">
              <button
                type="submit"
                className="min-h-[40px] w-full rounded-lg bg-brand px-3 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
              >
                Apply Custom Location
              </button>
            </div>
          </div>

          {customError && (
            <p role="status" className="text-xs font-semibold text-danger">
              {customError}
            </p>
          )}
        </form>
      )}
    </div>
  );
};
