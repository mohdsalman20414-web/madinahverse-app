export interface ResolvedGeoLocation {
  area: string;
  city: string;
  region: string;
  country: string;
  formatted: string;
}

export interface ReverseGeocodeResult {
  data: ResolvedGeoLocation | null;
  reason?: 'offline' | 'lookup-failed';
}

function buildLocationParts(
  area: string,
  city: string,
  region: string,
  country: string,
): ResolvedGeoLocation | null {
  const cleanArea = area.trim();
  const cleanCity = city.trim();
  const cleanRegion = region.trim();
  const cleanCountry = country.trim();

  const seen = new Set<string>();
  const parts: string[] = [];
  for (const part of [cleanArea, cleanCity, cleanRegion, cleanCountry]) {
    if (!part) continue;
    const key = part.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    parts.push(part);
  }

  if (parts.length === 0) return null;

  return {
    area: cleanArea,
    city: cleanCity || cleanArea || cleanRegion || cleanCountry,
    region: cleanRegion,
    country: cleanCountry,
    formatted: parts.join(', '),
  };
}

async function fetchNominatimReverse(
  lat: number,
  lng: number,
): Promise<ResolvedGeoLocation | null> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat.toFixed(
      6,
    )}&lon=${lng.toFixed(6)}&zoom=18&addressdetails=1&accept-language=en`;

    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;

    const json = (await res.json()) as {
      address?: Record<string, string | undefined>;
    };
    const addr = json.address;
    if (!addr) return null;

    const area =
      addr.neighbourhood ||
      addr.suburb ||
      addr.quarter ||
      addr.residential ||
      addr.hamlet ||
      addr.road ||
      '';

    const rawCity =
      addr.city ||
      addr.town ||
      addr.village ||
      addr.municipality ||
      addr.city_district ||
      addr.county ||
      addr.state_district ||
      '';

    // Clean "District" suffixes when Nominatim returns state_district like "Moradabad District"
    const city = rawCity.replace(/\s+District$/i, '').trim();
    const region = (addr.state || addr.province || addr.region || '').trim();
    const country = (addr.country || '').trim();

    return buildLocationParts(area, city, region, country);
  } catch {
    return null;
  }
}

async function fetchBigDataCloudReverse(
  lat: number,
  lng: number,
): Promise<ResolvedGeoLocation | null> {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat.toFixed(
      5,
    )}&longitude=${lng.toFixed(5)}&localityLanguage=en`;

    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;

    const json = (await res.json()) as {
      city?: string;
      locality?: string;
      principalSubdivision?: string;
      countryName?: string;
    };

    const locality = (json.locality || '').trim();
    const city = (json.city || '').trim();
    const region = (json.principalSubdivision || '').trim();
    const country = (json.countryName || '').trim();

    const area = locality && locality.toLowerCase() !== city.toLowerCase() ? locality : '';
    return buildLocationParts(area, city || locality, region, country);
  } catch {
    return null;
  }
}

export async function reverseGeocodeCoords(
  lat: number,
  lng: number,
): Promise<ReverseGeocodeResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { data: null, reason: 'offline' };
  }

  const nominatimResult = await fetchNominatimReverse(lat, lng);
  if (nominatimResult) {
    return { data: nominatimResult };
  }

  const bdcResult = await fetchBigDataCloudReverse(lat, lng);
  if (bdcResult) {
    return { data: bdcResult };
  }

  return { data: null, reason: 'lookup-failed' };
}

export interface SearchedPlaceResult {
  id: string;
  area: string;
  city: string;
  region: string;
  country: string;
  formatted: string;
  lat: number;
  lng: number;
  tzOffsetEstimate: number;
}

export interface ForwardSearchResponse {
  results: SearchedPlaceResult[];
  reason?: 'offline' | 'not-found' | 'failed';
}

function estimateTzOffset(country: string, lng: number): number {
  const c = country.toLowerCase();
  if (c.includes('india')) return 5.5;
  if (c.includes('pakistan')) return 5;
  if (c.includes('bangladesh')) return 6;
  if (c.includes('saudi')) return 3;
  if (c.includes('united arab emirates') || c === 'uae') return 4;
  if (c.includes('turkey') || c.includes('türkiye')) return 3;
  if (c.includes('united kingdom')) return 0;
  if (c.includes('egypt')) return 2;
  if (c.includes('iraq')) return 3;
  if (c.includes('malaysia')) return 8;
  if (c.includes('indonesia')) return 7;
  if (c.includes('japan')) return 9;
  return Math.max(-12, Math.min(14, Math.round((lng / 15) * 2) / 2));
}

export async function searchPlacesWorldwide(
  query: string,
): Promise<ForwardSearchResponse> {
  const trimmed = query.trim();
  if (!trimmed) return { results: [], reason: 'not-found' };

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { results: [], reason: 'offline' };
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&accept-language=en&q=${encodeURIComponent(
      trimmed,
    )}`;
    const res = await fetch(url, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return { results: [], reason: 'failed' };

    const rawList = (await res.json()) as Array<{
      place_id?: number;
      lat?: string;
      lon?: string;
      display_name?: string;
      address?: Record<string, string | undefined>;
    }>;

    if (!Array.isArray(rawList) || rawList.length === 0) {
      return { results: [], reason: 'not-found' };
    }

    const results: SearchedPlaceResult[] = [];
    for (const item of rawList) {
      const lat = Number.parseFloat(item.lat ?? '');
      const lng = Number.parseFloat(item.lon ?? '');
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

      const addr = item.address ?? {};
      const area =
        addr.neighbourhood ||
        addr.suburb ||
        addr.quarter ||
        addr.residential ||
        addr.hamlet ||
        '';
      const rawCity =
        addr.city ||
        addr.town ||
        addr.village ||
        addr.municipality ||
        addr.city_district ||
        addr.county ||
        addr.state_district ||
        trimmed;
      const city = rawCity.replace(/\s+District$/i, '').trim();
      const region = (addr.state || addr.province || addr.region || '').trim();
      const country = (addr.country || '').trim();

      const built = buildLocationParts(area, city, region, country);
      if (!built) continue;

      results.push({
        id: String(item.place_id ?? `${lat}-${lng}`),
        area: built.area,
        city: built.city,
        region: built.region,
        country: built.country,
        formatted: built.formatted,
        lat,
        lng,
        tzOffsetEstimate: estimateTzOffset(built.country, lng),
      });
    }

    if (results.length === 0) {
      return { results: [], reason: 'not-found' };
    }

    return { results };
  } catch {
    return { results: [], reason: 'failed' };
  }
}

