export interface LiveGpsFix {
  lat: number;
  lng: number;
  altitude: number | null;
  accuracyMeters: number | null;
}

export type LiveGpsErrorCode =
  | 'unsupported'
  | 'permission-denied'
  | 'timeout'
  | 'unavailable';

export interface LiveGpsResult {
  fix: LiveGpsFix | null;
  errorCode?: LiveGpsErrorCode;
  errorMessage?: string;
}

export const HIGH_ACCURACY_GPS_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 15000,
  maximumAge: 0,
};

export function requestLiveGpsFix(): Promise<LiveGpsResult> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({
        fix: null,
        errorCode: 'unsupported',
        errorMessage:
          'Geolocation is not supported in this browser. Search or enter your location manually below.',
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          fix: {
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            altitude:
              typeof pos.coords.altitude === 'number' && Number.isFinite(pos.coords.altitude)
                ? pos.coords.altitude
                : null,
            accuracyMeters:
              typeof pos.coords.accuracy === 'number' && Number.isFinite(pos.coords.accuracy)
                ? Math.round(pos.coords.accuracy)
                : null,
          },
        });
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          resolve({
            fix: null,
            errorCode: 'permission-denied',
            errorMessage:
              'Location permission was denied. Allow GPS access and tap Retry GPS, or choose your location manually below.',
          });
          return;
        }
        if (err.code === err.TIMEOUT) {
          resolve({
            fix: null,
            errorCode: 'timeout',
            errorMessage:
              'High-accuracy GPS timed out (15s). Tap Retry GPS or select your location manually below.',
          });
          return;
        }
        resolve({
          fix: null,
          errorCode: 'unavailable',
          errorMessage:
            'Unable to determine your live GPS position right now. Tap Retry GPS or choose your location manually below.',
        });
      },
      HIGH_ACCURACY_GPS_OPTIONS,
    );
  });
}
