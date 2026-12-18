import { useCallback, useEffect, useRef, useState } from 'react';

export type GreetingPlaybackKind = 'salam' | 'khuda-hafiz' | null;

// Strictly bound audio direction:
// Entry / App Open  -> Assalamu Alaikum (/audio/salam.mp3)
// Exit / Leave      -> Khuda Hafiz (/audio/khuda-hafiz.mp3)
const ENTRY_SALAM_AUDIO_URL = '/audio/salam.mp3';
const EXIT_KHUDA_HAFIZ_AUDIO_URL = '/audio/khuda-hafiz.mp3';

// Startup grace period (ms): prevents browser initial load, hydration, or StrictMode remounts
// from ever firing background/exit farewell triggers while the app is opening.
const EXIT_STARTUP_GRACE_MS = 1800;
const FAREWELL_COOLDOWN_MS = 2500;

type SessionLifecyclePhase = 'mounting' | 'active' | 'exiting';

export function useGreetingFarewellAudio(enabled: boolean) {
  const [playingKind, setPlayingKind] = useState<GreetingPlaybackKind>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [exitScreenVisible, setExitScreenVisible] = useState(false);

  const salamAudioRef = useRef<HTMLAudioElement | null>(null);
  const khudaHafizAudioRef = useRef<HTMLAudioElement | null>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const lifecyclePhaseRef = useRef<SessionLifecyclePhase>('mounting');
  const launchSalamAttemptedRef = useRef(false);
  const lastFarewellAtRef = useRef(0);
  const lastVisibilityRef = useRef<DocumentVisibilityState>(
    typeof document !== 'undefined' ? document.visibilityState : 'visible',
  );
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const stopAudioElement = (audio: HTMLAudioElement | null) => {
    if (!audio) return;
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch {
      // Ignore audio reset errors
    }
  };

  const stopAll = useCallback(() => {
    stopAudioElement(salamAudioRef.current);
    stopAudioElement(khudaHafizAudioRef.current);
    setPlayingKind(null);
  }, []);

  const ensureSalamAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!salamAudioRef.current) {
      const salam = new Audio(ENTRY_SALAM_AUDIO_URL);
      salam.preload = 'auto';
      salam.onended = () => setPlayingKind((curr) => (curr === 'salam' ? null : curr));
      salam.onerror = () => {
        setPlayingKind((curr) => (curr === 'salam' ? null : curr));
        setAudioUnavailable(true);
        setStatusMessage('Salam audio file could not be loaded right now.');
      };
      salamAudioRef.current = salam;
    }

    return salamAudioRef.current;
  }, []);

  const ensureKhudaHafizAudio = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') {
      return null;
    }

    if (!khudaHafizAudioRef.current) {
      const farewell = new Audio(EXIT_KHUDA_HAFIZ_AUDIO_URL);
      farewell.preload = 'auto';
      farewell.onended = () =>
        setPlayingKind((curr) => (curr === 'khuda-hafiz' ? null : curr));
      farewell.onerror = () => {
        setPlayingKind((curr) => (curr === 'khuda-hafiz' ? null : curr));
        setAudioUnavailable(true);
        setStatusMessage('Khuda Hafiz audio file could not be loaded right now.');
      };
      khudaHafizAudioRef.current = farewell;
    }

    return khudaHafizAudioRef.current;
  }, []);

  const playSalam = useCallback(
    async (isAutoLaunch = false): Promise<boolean> => {
      const salam = ensureSalamAudio();
      if (!salam) {
        setAudioUnavailable(true);
        return false;
      }

      // Strictly clear any farewell/prior playback before playing Salam on entry
      stopAll();
      if (lifecyclePhaseRef.current === 'exiting') {
        lifecyclePhaseRef.current = 'active';
      }
      setAudioUnavailable(false);
      setPlayingKind('salam');

      try {
        salam.currentTime = 0;
        await salam.play();
        setAutoplayBlocked(false);
        setStatusMessage('Assalamu Alaikum — Salam audio played.');
        return true;
      } catch {
        setPlayingKind(null);
        if (isAutoLaunch) {
          setAutoplayBlocked(true);
          setStatusMessage(
            'Browser autoplay paused launch sound — tap "Play Salam Audio" to hear Assalamu Alaikum.',
          );
        } else {
          setStatusMessage('Unable to start Salam audio playback in this browser.');
        }
        return false;
      }
    },
    [ensureSalamAudio, stopAll],
  );

  const playKhudaHafiz = useCallback(
    async (isAutoExitTrigger = false): Promise<boolean> => {
      if (isAutoExitTrigger) {
        const elapsedSinceMount = Date.now() - mountedAtRef.current;
        if (
          !enabledRef.current ||
          lifecyclePhaseRef.current !== 'active' ||
          elapsedSinceMount < EXIT_STARTUP_GRACE_MS
        ) {
          return false;
        }
      }

      const now = Date.now();
      if (isAutoExitTrigger && now - lastFarewellAtRef.current < FAREWELL_COOLDOWN_MS) {
        return false;
      }
      lastFarewellAtRef.current = now;

      const farewell = ensureKhudaHafizAudio();
      if (!farewell) {
        if (!isAutoExitTrigger) {
          setAudioUnavailable(true);
        }
        return false;
      }

      stopAll();
      if (!isAutoExitTrigger) {
        setAudioUnavailable(false);
      }
      setPlayingKind('khuda-hafiz');

      try {
        farewell.currentTime = 0;
        await farewell.play();
        setStatusMessage('Khuda Hafiz — farewell audio played.');
        return true;
      } catch {
        setPlayingKind(null);
        if (!isAutoExitTrigger) {
          setStatusMessage(
            'Browser paused playback. Tap "Play Khuda Hafiz Audio" directly to listen.',
          );
        }
        return false;
      }
    },
    [ensureKhudaHafizAudio, stopAll],
  );

  const triggerExitWithFarewell = useCallback(async () => {
    lifecyclePhaseRef.current = 'exiting';
    setExitScreenVisible(true);
    if (enabledRef.current) {
      await playKhudaHafiz(false);
    }
  }, [playKhudaHafiz]);

  const closeExitScreen = useCallback(() => {
    lifecyclePhaseRef.current = 'active';
    setExitScreenVisible(false);
  }, []);

  const dismissBanner = useCallback(() => {
    setBannerDismissed(true);
  }, []);

  const reopenBanner = useCallback(() => {
    setBannerDismissed(false);
  }, []);

  // App Entry / Open: StrictMode-safe short defer before triggering Assalamu Alaikum
  useEffect(() => {
    mountedAtRef.current = Date.now();
    lifecyclePhaseRef.current = 'mounting';
    lastVisibilityRef.current =
      typeof document !== 'undefined' ? document.visibilityState : 'visible';

    const entryTimer = window.setTimeout(() => {
      lifecyclePhaseRef.current = 'active';

      if (
        enabledRef.current &&
        !launchSalamAttemptedRef.current &&
        typeof document !== 'undefined' &&
        !document.hidden
      ) {
        launchSalamAttemptedRef.current = true;
        void playSalam(true);
      }
    }, 80);

    const graceTimer = window.setTimeout(() => {
      if (lifecyclePhaseRef.current === 'mounting') {
        lifecyclePhaseRef.current = 'active';
      }
    }, EXIT_STARTUP_GRACE_MS);

    return () => {
      window.clearTimeout(entryTimer);
      window.clearTimeout(graceTimer);
      stopAll();
    };
  }, [playSalam, stopAll]);

  // If app was loaded while setting was off and user enables it cleanly, allow Salam greeting
  useEffect(() => {
    if (
      enabled &&
      lifecyclePhaseRef.current === 'active' &&
      !launchSalamAttemptedRef.current &&
      typeof document !== 'undefined' &&
      !document.hidden
    ) {
      launchSalamAttemptedRef.current = true;
      void playSalam(true);
    }
  }, [enabled, playSalam]);

  // App Exit / Close / Background: guarded by startup grace period + active lifecycle state
  useEffect(() => {
    const handleVisibilityChange = () => {
      const prevVisibility = lastVisibilityRef.current;
      const nextVisibility = document.visibilityState;
      lastVisibilityRef.current = nextVisibility;

      const isBecomingHidden = document.hidden || nextVisibility === 'hidden';
      const wasVisible = prevVisibility === 'visible';
      const pastStartupGrace = Date.now() - mountedAtRef.current >= EXIT_STARTUP_GRACE_MS;

      if (
        isBecomingHidden &&
        wasVisible &&
        pastStartupGrace &&
        lifecyclePhaseRef.current === 'active' &&
        enabledRef.current
      ) {
        void playKhudaHafiz(true);
      }
    };

    const handlePageHide = () => {
      const pastStartupGrace = Date.now() - mountedAtRef.current >= EXIT_STARTUP_GRACE_MS;
      if (pastStartupGrace && lifecyclePhaseRef.current === 'active' && enabledRef.current) {
        lifecyclePhaseRef.current = 'exiting';
        void playKhudaHafiz(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [playKhudaHafiz]);

  // Final cleanup of HTMLAudioElement instances
  useEffect(() => {
    return () => {
      stopAll();
      salamAudioRef.current = null;
      khudaHafizAudioRef.current = null;
    };
  }, [stopAll]);

  return {
    playingKind,
    autoplayBlocked,
    audioUnavailable,
    statusMessage,
    bannerDismissed,
    exitScreenVisible,
    playSalam: () => void playSalam(false),
    playKhudaHafiz: () => void playKhudaHafiz(false),
    triggerExitWithFarewell: () => void triggerExitWithFarewell(),
    closeExitScreen,
    dismissBanner,
    reopenBanner,
  };
}
