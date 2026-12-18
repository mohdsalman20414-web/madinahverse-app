import { useCallback, useEffect, useState } from 'react';
import type { NaatTrack } from '../data/naatLibraryData';

const OFFLINE_NAATS_KEY = 'jannat_ka_safar_offline_naats_v1';
const NAAT_AUDIO_CACHE_NAME = 'jks-offline-naat-audio-v1';

function loadSavedNaatIds(): string[] {
  try {
    const raw = window.localStorage.getItem(OFFLINE_NAATS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function useOfflineNaatAudio(isOnline: boolean) {
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedNaatIds);
  const [busyTrackId, setBusyTrackId] = useState<string | null>(null);
  const [offlineError, setOfflineError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(OFFLINE_NAATS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const isTrackSaved = useCallback(
    (trackId: string) => savedIds.includes(trackId),
    [savedIds],
  );

  const saveTrackOffline = useCallback(
    async (track: NaatTrack): Promise<boolean> => {
      setOfflineError(null);
      if (!track.offlineDownloadPermitted) {
        setOfflineError(
          `Offline download disabled: "${track.title}" is licensed under ${track.licenseName} (streaming only).`,
        );
        return false;
      }

      if (!isOnline) {
        setOfflineError('Offline — connect to the internet to save this authorized recording.');
        return false;
      }

      setBusyTrackId(track.id);
      try {
        const res = await fetch(track.audioUrl, { cache: 'no-store' });
        if (!res.ok) {
          throw new Error('Download failed');
        }
        if ('caches' in window) {
          const cache = await window.caches.open(NAAT_AUDIO_CACHE_NAME);
          await cache.put(track.audioUrl, res.clone());
        }
        setSavedIds((prev) => (prev.includes(track.id) ? prev : [...prev, track.id]));
        return true;
      } catch {
        setOfflineError(
          'Unable to cache this recording right now. Check your connection or open the archive link.',
        );
        return false;
      } finally {
        setBusyTrackId(null);
      }
    },
    [isOnline],
  );

  const downloadTrackFile = useCallback(
    async (track: NaatTrack): Promise<boolean> => {
      setOfflineError(null);
      if (!track.offlineDownloadPermitted) {
        setOfflineError(
          `Download restricted: ${track.licenseName} permits streaming only.`,
        );
        return false;
      }

      setBusyTrackId(track.id);
      try {
        let blob: Blob | null = null;
        if ('caches' in window) {
          const cache = await window.caches.open(NAAT_AUDIO_CACHE_NAME);
          const cached = await cache.match(track.audioUrl);
          if (cached) {
            blob = await cached.blob();
          }
        }

        if (!blob) {
          if (!isOnline) {
            setOfflineError('Offline — save this recording while online before exporting.');
            return false;
          }
          const res = await fetch(track.audioUrl);
          if (!res.ok) throw new Error('Download failed');
          blob = await res.blob();
        }

        const blobUrl = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = blobUrl;
        const safeName = `${track.title}-${track.reciterName}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        anchor.download = `${safeName}.mp3`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
        return true;
      } catch {
        setOfflineError('Unable to download MP3 right now. Please try again while online.');
        return false;
      } finally {
        setBusyTrackId(null);
      }
    },
    [isOnline],
  );

  const removeOfflineTrack = useCallback(async (track: NaatTrack) => {
    setOfflineError(null);
    try {
      if ('caches' in window) {
        const cache = await window.caches.open(NAAT_AUDIO_CACHE_NAME);
        await cache.delete(track.audioUrl);
      }
    } catch {
      // Ignore cache delete errors
    }
    setSavedIds((prev) => prev.filter((id) => id !== track.id));
  }, []);

  const resolvePlayableSource = useCallback(
    async (
      track: NaatTrack,
    ): Promise<{ src: string; isObjectUrl: boolean; fromOfflineCache: boolean } | null> => {
      if (track.offlineDownloadPermitted && 'caches' in window) {
        try {
          const cache = await window.caches.open(NAAT_AUDIO_CACHE_NAME);
          const cached = await cache.match(track.audioUrl);
          if (cached) {
            const blob = await cached.blob();
            return {
              src: URL.createObjectURL(blob),
              isObjectUrl: true,
              fromOfflineCache: true,
            };
          }
        } catch {
          // Fall back to streaming URL
        }
      }

      if (!isOnline) {
        return null;
      }

      return {
        src: track.audioUrl,
        isObjectUrl: false,
        fromOfflineCache: false,
      };
    },
    [isOnline],
  );

  const clearAllOfflineNaats = useCallback(async () => {
    try {
      if ('caches' in window) {
        await window.caches.delete(NAAT_AUDIO_CACHE_NAME);
      }
    } catch {
      // Ignore
    }
    setSavedIds([]);
  }, []);

  return {
    savedIds,
    busyTrackId,
    offlineError,
    clearOfflineError: () => setOfflineError(null),
    isTrackSaved,
    saveTrackOffline,
    downloadTrackFile,
    removeOfflineTrack,
    resolvePlayableSource,
    clearAllOfflineNaats,
  };
}
