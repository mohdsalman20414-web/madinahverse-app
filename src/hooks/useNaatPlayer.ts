import { useCallback, useEffect, useRef, useState } from 'react';
import { NAAT_LIBRARY_TRACKS, type NaatTrack } from '../data/naatLibraryData';

const NAAT_FAVORITES_KEY = 'jannat_ka_safar_naat_favorites_v1';

export type NaatRepeatMode = 'off' | 'one' | 'all';
export type NaatPlaybackState = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

function loadFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(NAAT_FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function useNaatPlayer(
  resolvePlayableSource: (
    track: NaatTrack,
  ) => Promise<{ src: string; isObjectUrl: boolean; fromOfflineCache: boolean } | null>,
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeObjectUrlRef = useRef<string | null>(null);
  const queueRef = useRef<NaatTrack[]>(NAAT_LIBRARY_TRACKS);
  const loadRequestRef = useRef(0);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(loadFavorites);
  const [currentTrack, setCurrentTrack] = useState<NaatTrack | null>(null);
  const [playbackState, setPlaybackState] = useState<NaatPlaybackState>('idle');
  const [repeatMode, setRepeatMode] = useState<NaatRepeatMode>('off');
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const repeatModeRef = useRef<NaatRepeatMode>(repeatMode);
  repeatModeRef.current = repeatMode;
  const currentTrackRef = useRef<NaatTrack | null>(currentTrack);
  currentTrackRef.current = currentTrack;

  useEffect(() => {
    try {
      window.localStorage.setItem(NAAT_FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const revokeActiveBlob = useCallback(() => {
    if (activeObjectUrlRef.current) {
      URL.revokeObjectURL(activeObjectUrlRef.current);
      activeObjectUrlRef.current = null;
    }
  }, []);

  const isFavorite = useCallback(
    (trackId: string) => favoriteIds.includes(trackId),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((trackId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(trackId) ? prev.filter((id) => id !== trackId) : [...prev, trackId],
    );
  }, []);

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, []);

  const cycleRepeatMode = useCallback(() => {
    setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'));
  }, []);

  const playTrack = useCallback(
    async (track: NaatTrack, queue?: NaatTrack[]) => {
      if (queue && queue.length > 0) {
        queueRef.current = queue;
      }

      const audio = audioRef.current;
      if (!audio) return;

      const reqId = ++loadRequestRef.current;
      setErrorMessage(null);
      setCurrentTrack(track);
      setPlaybackState('loading');
      setCurrentTimeSec(0);
      setDurationSec(track.durationSec || 0);

      const resolved = await resolvePlayableSource(track);
      if (reqId !== loadRequestRef.current) return;

      if (!resolved) {
        setPlaybackState('error');
        setErrorMessage(
          track.offlineDownloadPermitted
            ? 'You are offline and this recording is not saved offline yet.'
            : 'You are offline. This stream-only recording requires an active internet connection.',
        );
        return;
      }

      revokeActiveBlob();
      if (resolved.isObjectUrl) {
        activeObjectUrlRef.current = resolved.src;
      }

      audio.src = resolved.src;
      audio.load();

      try {
        await audio.play();
        if (reqId === loadRequestRef.current) {
          setPlaybackState('playing');
        }
      } catch {
        if (reqId === loadRequestRef.current) {
          setPlaybackState('paused');
        }
      }
    },
    [resolvePlayableSource, revokeActiveBlob],
  );

  const togglePlayPause = useCallback(
    async (fallbackTrack?: NaatTrack) => {
      const audio = audioRef.current;
      if (!audio) return;

      if (!currentTrackRef.current) {
        const first = fallbackTrack ?? queueRef.current[0] ?? NAAT_LIBRARY_TRACKS[0];
        if (first) {
          await playTrack(first);
        }
        return;
      }

      if (playbackState === 'playing') {
        audio.pause();
        setPlaybackState('paused');
        return;
      }

      try {
        setErrorMessage(null);
        await audio.play();
        setPlaybackState('playing');
      } catch {
        await playTrack(currentTrackRef.current);
      }
    },
    [playbackState, playTrack],
  );

  const stopPlayback = useCallback(() => {
    const audio = audioRef.current;
    loadRequestRef.current++;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    revokeActiveBlob();
    setCurrentTrack(null);
    setPlaybackState('idle');
    setCurrentTimeSec(0);
    setDurationSec(0);
    setErrorMessage(null);
  }, [revokeActiveBlob]);

  const playNext = useCallback(() => {
    const list = queueRef.current.length > 0 ? queueRef.current : NAAT_LIBRARY_TRACKS;
    if (list.length === 0) return;

    const current = currentTrackRef.current;
    if (!current) {
      void playTrack(list[0], list);
      return;
    }

    const idx = list.findIndex((t) => t.id === current.id);
    const nextIdx = idx === -1 ? 0 : (idx + 1) % list.length;
    void playTrack(list[nextIdx], list);
  }, [playTrack]);

  const playPrevious = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 4) {
      audio.currentTime = 0;
      setCurrentTimeSec(0);
      return;
    }

    const list = queueRef.current.length > 0 ? queueRef.current : NAAT_LIBRARY_TRACKS;
    if (list.length === 0) return;

    const current = currentTrackRef.current;
    if (!current) {
      void playTrack(list[0], list);
      return;
    }

    const idx = list.findIndex((t) => t.id === current.id);
    const prevIdx = idx <= 0 ? list.length - 1 : idx - 1;
    void playTrack(list[prevIdx], list);
  }, [playTrack]);

  const seekTo = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(seconds)) return;
    const clamped = Math.max(0, Math.min(audio.duration || seconds, seconds));
    audio.currentTime = clamped;
    setCurrentTimeSec(clamped);
  }, []);

  // Create persistent audio element once at app root for continuous background playback
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      setCurrentTimeSec(audio.currentTime || 0);
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDurationSec(audio.duration);
      }
      if ('mediaSession' in navigator && 'setPositionState' in navigator.mediaSession) {
        try {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            navigator.mediaSession.setPositionState({
              duration: audio.duration,
              playbackRate: audio.playbackRate || 1,
              position: Math.min(audio.currentTime || 0, audio.duration),
            });
          }
        } catch {
          // Ignore MediaSession position errors
        }
      }
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDurationSec(audio.duration);
      }
    };

    const handlePlay = () => setPlaybackState('playing');
    const handlePause = () => {
      if (currentTrackRef.current && !audio.ended) {
        setPlaybackState((prev) => (prev === 'idle' ? 'idle' : 'paused'));
      }
    };

    const handleEnded = () => {
      const mode = repeatModeRef.current;
      const track = currentTrackRef.current;
      if (mode === 'one' && track) {
        audio.currentTime = 0;
        void audio.play().catch(() => setPlaybackState('paused'));
        return;
      }

      const list = queueRef.current.length > 0 ? queueRef.current : NAAT_LIBRARY_TRACKS;
      if (!track || list.length === 0) {
        setPlaybackState('paused');
        return;
      }

      const idx = list.findIndex((t) => t.id === track.id);
      if (idx >= 0 && idx < list.length - 1) {
        void playTrack(list[idx + 1], list);
      } else if (mode === 'all') {
        void playTrack(list[0], list);
      } else {
        setPlaybackState('paused');
        setCurrentTimeSec(0);
      }
    };

    const handleError = () => {
      if (!currentTrackRef.current) return;
      setPlaybackState('error');
      setErrorMessage(
        'Could not stream this audio right now. Check your internet connection or try an offline-saved Naat.',
      );
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      revokeActiveBlob();
    };
  }, [playTrack, revokeActiveBlob]);

  // Wire OS lock-screen / background Media Session metadata & controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;

    if (!currentTrack) {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = 'none';
      return;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.reciterName,
      album: `${currentTrack.album} · Jannat Ka Safar`,
      artwork: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
      ],
    });

    navigator.mediaSession.playbackState =
      playbackState === 'playing' ? 'playing' : playbackState === 'paused' ? 'paused' : 'none';

    const setHandler = (
      action: MediaSessionAction,
      handler: MediaSessionActionHandler | null,
    ) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {
        // Action not supported in current browser
      }
    };

    setHandler('play', () => void togglePlayPause());
    setHandler('pause', () => void togglePlayPause());
    setHandler('previoustrack', () => playPrevious());
    setHandler('nexttrack', () => playNext());
    setHandler('seekbackward', (details) => {
      const audio = audioRef.current;
      if (audio) seekTo((audio.currentTime || 0) - (details.seekOffset ?? 10));
    });
    setHandler('seekforward', (details) => {
      const audio = audioRef.current;
      if (audio) seekTo((audio.currentTime || 0) + (details.seekOffset ?? 10));
    });
    setHandler('seekto', (details) => {
      if (typeof details.seekTime === 'number') {
        seekTo(details.seekTime);
      }
    });
  }, [currentTrack, playbackState, togglePlayPause, playNext, playPrevious, seekTo]);

  return {
    currentTrack,
    playbackState,
    repeatMode,
    currentTimeSec,
    durationSec,
    errorMessage,
    favoriteIds,
    isFavorite,
    toggleFavorite,
    clearFavorites,
    playTrack,
    togglePlayPause,
    stopPlayback,
    playNext,
    playPrevious,
    cycleRepeatMode,
    seekTo,
  };
}
