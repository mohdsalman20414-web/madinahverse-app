import { useCallback, useEffect, useRef, useState } from 'react';
import {
  type ReciterId,
  buildAyahAudioUrl,
  findReciterById,
} from '../data/reciters';

const RECITER_STORAGE_KEY = 'jannat_ka_safar_reciter_v1';

export interface AudioTrackItem {
  surahNumber: number;
  surahName: string;
  ayahNumber: number;
  globalAyahNumber: number;
}

function loadSavedReciter(): ReciterId {
  try {
    const raw = window.localStorage.getItem(RECITER_STORAGE_KEY);
    if (!raw) return 'ar.alafasy';
    return findReciterById(raw).id;
  } catch {
    return 'ar.alafasy';
  }
}

export function useQuranAudio(tracks: AudioTrackItem[]) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [reciterId, setReciterIdState] = useState<ReciterId>(loadSavedReciter);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [verseProgress, setVerseProgress] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);

  const tracksRef = useRef(tracks);
  const activeIndexRef = useRef(activeIndex);
  const autoAdvanceRef = useRef(autoAdvance);
  const reciterRef = useRef(reciterId);
  const isMutedRef = useRef(isMuted);

  tracksRef.current = tracks;
  activeIndexRef.current = activeIndex;
  autoAdvanceRef.current = autoAdvance;
  reciterRef.current = reciterId;
  isMutedRef.current = isMuted;

  const stopAudio = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setIsPlaying(false);
    setIsBuffering(false);
    setVerseProgress(0);
  }, []);

  const playTrackAtIndex = useCallback((index: number, chosenReciter?: ReciterId) => {
    const list = tracksRef.current;
    if (index < 0 || index >= list.length) {
      setIsPlaying(false);
      setIsBuffering(false);
      setVerseProgress(0);
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    const track = list[index];
    const url = buildAyahAudioUrl(chosenReciter ?? reciterRef.current, track.globalAyahNumber);

    setActiveIndex(index);
    setAudioError(null);
    setIsBuffering(true);
    setVerseProgress(0);

    audio.muted = isMutedRef.current;
    audio.src = url;
    audio.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError(
        'Original Tilawat audio stream unavailable or offline. Check your connection and tap Play to retry.',
      );
    });
  }, []);

  // Initialize single Audio instance
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.muted = isMutedRef.current;
    audioRef.current = audio;

    const handlePlaying = () => {
      setIsPlaying(true);
      setIsBuffering(false);
      setAudioError(null);
    };

    const handleWaiting = () => {
      setIsBuffering(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleTimeUpdate = () => {
      if (audio.duration > 0 && Number.isFinite(audio.duration)) {
        setVerseProgress(Math.min(1, audio.currentTime / audio.duration));
      }
    };

    const handleEnded = () => {
      const nextIdx = activeIndexRef.current + 1;
      if (autoAdvanceRef.current && nextIdx < tracksRef.current.length) {
        playTrackAtIndex(nextIdx);
      } else {
        setIsPlaying(false);
        setIsBuffering(false);
        setVerseProgress(0);
      }
    };

    const handleError = () => {
      setIsPlaying(false);
      setIsBuffering(false);
      setAudioError(
        'Tilawat audio recording could not load. Check your connection or select another reciter.',
      );
    };

    audio.addEventListener('playing', handlePlaying);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('playing', handlePlaying);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [playTrackAtIndex]);

  // Reset playback cleanly when the list of verses changes (new Surah or Para)
  const firstGlobal = tracks[0]?.globalAyahNumber ?? 0;
  const trackLength = tracks.length;

  useEffect(() => {
    stopAudio();
    setActiveIndex(0);
    setAudioError(null);
  }, [firstGlobal, trackLength, stopAudio]);

  const setReciterId = useCallback(
    (nextId: ReciterId) => {
      setReciterIdState(nextId);
      try {
        window.localStorage.setItem(RECITER_STORAGE_KEY, nextId);
      } catch {
        // Ignore storage errors
      }
      if (isPlaying || isBuffering) {
        playTrackAtIndex(activeIndexRef.current, nextId);
      }
    },
    [isPlaying, isBuffering, playTrackAtIndex],
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || tracksRef.current.length === 0) return;

    if (isPlaying) {
      audio.pause();
      return;
    }

    if (audio.src && !audioError && audio.currentTime > 0 && !audio.ended) {
      audio.play().catch(() => {
        playTrackAtIndex(activeIndexRef.current);
      });
      return;
    }

    playTrackAtIndex(activeIndexRef.current);
  }, [isPlaying, audioError, playTrackAtIndex]);

  const toggleVersePlay = useCallback(
    (surahNumber: number, ayahNumber: number) => {
      const idx = tracksRef.current.findIndex(
        (t) => t.surahNumber === surahNumber && t.ayahNumber === ayahNumber,
      );
      if (idx === -1) return;

      const audio = audioRef.current;
      if (idx === activeIndexRef.current && isPlaying && audio) {
        audio.pause();
        return;
      }
      playTrackAtIndex(idx);
    },
    [isPlaying, playTrackAtIndex],
  );

  const nextVerse = useCallback(() => {
    const nextIdx = activeIndexRef.current + 1;
    if (nextIdx < tracksRef.current.length) {
      playTrackAtIndex(nextIdx);
    }
  }, [playTrackAtIndex]);

  const prevVerse = useCallback(() => {
    const prevIdx = activeIndexRef.current - 1;
    if (prevIdx >= 0) {
      playTrackAtIndex(prevIdx);
    }
  }, [playTrackAtIndex]);

  const toggleAutoAdvance = useCallback(() => {
    setAutoAdvance((prev) => !prev);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const activeTrack = tracks[activeIndex] ?? null;

  return {
    reciterId,
    activeTrack,
    activeIndex,
    isPlaying,
    isBuffering,
    isMuted,
    autoAdvance,
    verseProgress,
    audioError,
    setReciterId,
    togglePlayPause,
    toggleVersePlay,
    nextVerse,
    prevVerse,
    toggleAutoAdvance,
    toggleMute,
    stopAudio,
  };
}
