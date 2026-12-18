import { useCallback, useEffect, useRef, useState } from 'react';
import { type AzanSourceId, findAzanSourceById } from '../data/azanSources';
import {
  type AsrMethod,
  type PrayerId,
  type PrayerOffsets,
  computeDailyPrayerTimes,
  getTimeZoneOffsetHours,
} from '../utils/prayerTimes';
import type { PrayerLocation } from './usePrayerSettings';

const AZAN_PREFS_KEY = 'jannat_ka_safar_azan_prefs_v1';

export type AzanPrayerAlerts = Record<PrayerId, boolean>;
export type AzanPlaybackState = 'idle' | 'buffering' | 'playing' | 'paused';
export type AzanActiveMode = 'stream' | 'fallback-stream';

interface StoredAzanPrefs {
  sourceId: AzanSourceId;
  alerts: AzanPrayerAlerts;
}

const DEFAULT_ALERTS: AzanPrayerAlerts = {
  fajr: true,
  dhuhr: true,
  asr: true,
  maghrib: true,
  isha: true,
};

const DEFAULT_PREFS: StoredAzanPrefs = {
  sourceId: 'makkah-azan',
  alerts: { ...DEFAULT_ALERTS },
};

function loadAzanPrefs(): StoredAzanPrefs {
  try {
    const raw = window.localStorage.getItem(AZAN_PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;

    const parsed = JSON.parse(raw) as Partial<StoredAzanPrefs>;
    const source = findAzanSourceById(typeof parsed.sourceId === 'string' ? parsed.sourceId : '');
    const rawAlerts = (parsed.alerts ?? {}) as Partial<AzanPrayerAlerts>;

    return {
      sourceId: source.id,
      alerts: {
        fajr: typeof rawAlerts.fajr === 'boolean' ? rawAlerts.fajr : true,
        dhuhr: typeof rawAlerts.dhuhr === 'boolean' ? rawAlerts.dhuhr : true,
        asr: typeof rawAlerts.asr === 'boolean' ? rawAlerts.asr : true,
        maghrib: typeof rawAlerts.maghrib === 'boolean' ? rawAlerts.maghrib : true,
        isha: typeof rawAlerts.isha === 'boolean' ? rawAlerts.isha : true,
      },
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

interface UseAzanAlertsOptions {
  location: PrayerLocation;
  asrMethod: AsrMethod;
  offsets: PrayerOffsets;
}

export function useAzanAlerts({ location, asrMethod, offsets }: UseAzanAlertsOptions) {
  const [prefs, setPrefs] = useState<StoredAzanPrefs>(loadAzanPrefs);
  const [playbackState, setPlaybackState] = useState<AzanPlaybackState>('idle');
  const [activeMode, setActiveMode] = useState<AzanActiveMode>('stream');
  const [activeLabel, setActiveLabel] = useState<string>('Ready');
  const [isMuted, setIsMuted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stageRef = useRef<'primary' | 'fallback'>('primary');
  const sourceIdRef = useRef<AzanSourceId>(prefs.sourceId);
  const activeLabelRef = useRef<string>('Azan');
  const isMutedRef = useRef(isMuted);
  const triggeredTodayRef = useRef<Set<string>>(new Set());

  sourceIdRef.current = prefs.sourceId;
  isMutedRef.current = isMuted;

  useEffect(() => {
    try {
      window.localStorage.setItem(AZAN_PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [prefs]);

  const stopAzan = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setPlaybackState('idle');
    setProgress(0);
    setCurrentTimeSec(0);
    setDurationSec(0);
    setActiveLabel('Ready');
  }, []);

  const playStreamUrl = useCallback(
    (url: string, stage: 'primary' | 'fallback', label: string, notice: string | null) => {
      const audio = audioRef.current;
      if (!audio) {
        setPlaybackState('idle');
        setStatusMessage('Audio player is unavailable on this browser.');
        return;
      }

      stageRef.current = stage;
      activeLabelRef.current = label;
      setActiveLabel(label);
      setActiveMode(stage === 'primary' ? 'stream' : 'fallback-stream');
      setPlaybackState('buffering');
      setStatusMessage(notice);
      setProgress(0);
      setCurrentTimeSec(0);
      setDurationSec(0);

      audio.muted = isMutedRef.current;
      audio.src = url;
      audio.play().catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;

        if (err instanceof DOMException && err.name === 'NotAllowedError') {
          setPlaybackState('idle');
          setStatusMessage(
            `${label}: Browser paused autoplay. Tap Play or Test Azan to allow sound.`,
          );
          return;
        }

        const source = findAzanSourceById(sourceIdRef.current);
        if (stage === 'primary' && source.fallbackUrl) {
          playStreamUrl(
            source.fallbackUrl,
            'fallback',
            label,
            'Primary Azan recording unavailable — switched to alternate Azan recording.',
          );
          return;
        }

        setPlaybackState('idle');
        setProgress(0);
        setCurrentTimeSec(0);
        setDurationSec(0);
        setActiveLabel('Ready');
        setStatusMessage(
          'Original Azan audio recording is unavailable offline or blocked. Check your connection and tap Play to retry.',
        );
      });
    },
    [],
  );

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'none';
    audio.muted = isMutedRef.current;
    audioRef.current = audio;

    const handlePlaying = () => {
      setPlaybackState('playing');
    };

    const handleWaiting = () => {
      setPlaybackState('buffering');
    };

    const handlePause = () => {
      if (!audio.ended && audio.src) {
        setPlaybackState('paused');
      }
    };

    const handleTimeUpdate = () => {
      const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      setCurrentTimeSec(cur);
      setDurationSec(dur);
      setProgress(dur > 0 ? Math.min(1, cur / dur) : 0);
    };

    const handleEnded = () => {
      setPlaybackState('idle');
      setProgress(0);
      setCurrentTimeSec(0);
      setDurationSec(0);
      setActiveLabel('Ready');
    };

    const handleError = () => {
      const source = findAzanSourceById(sourceIdRef.current);
      if (stageRef.current === 'primary' && source.fallbackUrl) {
        playStreamUrl(
          source.fallbackUrl,
          'fallback',
          activeLabelRef.current,
          'Primary Azan recording unavailable — switched to alternate Azan recording.',
        );
        return;
      }

      setPlaybackState('idle');
      setProgress(0);
      setCurrentTimeSec(0);
      setDurationSec(0);
      setActiveLabel('Ready');
      setStatusMessage(
        'Original Azan audio recording could not load or is unavailable offline. Check your connection and tap Play to retry.',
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
  }, [playStreamUrl]);

  const playAzan = useCallback(
    (label?: string) => {
      const source = findAzanSourceById(prefs.sourceId);
      const displayLabel = label ?? source.label;
      activeLabelRef.current = displayLabel;
      setActiveLabel(displayLabel);

      if (playbackState === 'paused' && audioRef.current?.src) {
        audioRef.current
          .play()
          .then(() => setPlaybackState('playing'))
          .catch(() => {
            playStreamUrl(source.primaryUrl, 'primary', displayLabel, null);
          });
        return;
      }

      playStreamUrl(source.primaryUrl, 'primary', displayLabel, null);
    },
    [prefs.sourceId, playbackState, playStreamUrl],
  );

  const pauseAzan = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
      setPlaybackState('paused');
    }
  }, []);

  const testAzan = useCallback(() => {
    const source = findAzanSourceById(prefs.sourceId);
    const label = `Test · ${source.label}`;
    playStreamUrl(source.primaryUrl, 'primary', label, null);
  }, [prefs.sourceId, playStreamUrl]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  const setSelectedSourceId = useCallback(
    (sourceId: AzanSourceId) => {
      setPrefs((prev) => ({ ...prev, sourceId }));
      setStatusMessage(null);
      if (playbackState === 'playing' || playbackState === 'buffering') {
        const nextSource = findAzanSourceById(sourceId);
        playStreamUrl(nextSource.primaryUrl, 'primary', nextSource.label, null);
      }
    },
    [playbackState, playStreamUrl],
  );

  const togglePrayerAlert = useCallback((prayerId: PrayerId) => {
    setPrefs((prev) => ({
      ...prev,
      alerts: {
        ...prev.alerts,
        [prayerId]: !prev.alerts[prayerId],
      },
    }));
  }, []);

  const resetAzanPrefs = useCallback(() => {
    stopAzan();
    setIsMuted(false);
    setPrefs({
      sourceId: DEFAULT_PREFS.sourceId,
      alerts: { ...DEFAULT_ALERTS },
    });
    setStatusMessage('Azan & audio preferences reset to defaults.');
  }, [stopAzan]);

  // Watch local prayer times every 15s while app stays open
  useEffect(() => {
    const checkPrayerTime = () => {
      const now = new Date();
      const tzOffsetHours = location.timeZone
        ? getTimeZoneOffsetHours(location.timeZone, now)
        : location.manualTzOffset;

      const prayers = computeDailyPrayerTimes({
        date: now,
        lat: location.lat,
        lng: location.lng,
        timeZoneOffsetHours: tzOffsetHours,
        asrMethod,
        offsets,
      });

      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const dayStamp = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;

      for (const prayer of prayers) {
        if (!prefs.alerts[prayer.id]) continue;
        const prayerMinutes = Math.floor(prayer.minutesFromMidnight);
        const triggerKey = `${dayStamp}:${prayer.id}`;

        if (currentMinutes === prayerMinutes && !triggeredTodayRef.current.has(triggerKey)) {
          triggeredTodayRef.current.add(triggerKey);
          const source = findAzanSourceById(sourceIdRef.current);
          const label = `${prayer.name} Azan`;
          playStreamUrl(
            source.primaryUrl,
            'primary',
            label,
            `It is time for ${prayer.name} (${prayer.formatted}).`,
          );
          break;
        }
      }
    };

    const interval = window.setInterval(checkPrayerTime, 15000);
    return () => window.clearInterval(interval);
  }, [location, asrMethod, offsets, prefs.alerts, playStreamUrl]);

  return {
    selectedSourceId: prefs.sourceId,
    alerts: prefs.alerts,
    playbackState,
    activeMode,
    activeLabel,
    isMuted,
    statusMessage,
    progress,
    currentTimeSec,
    durationSec,
    playAzan,
    pauseAzan,
    stopAzan,
    testAzan,
    toggleMute,
    setSelectedSourceId,
    togglePrayerAlert,
    resetAzanPrefs,
  };
}
