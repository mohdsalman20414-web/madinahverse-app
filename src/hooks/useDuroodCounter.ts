import { useCallback, useEffect, useState } from 'react';

interface DuroodStorage {
  total: number;
  today: number;
  dayKey: string;
}

const STORAGE_KEY = 'jannat_ka_safar_durood_v1';

function readStoredState(currentDayKey: string): DuroodStorage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { total: 0, today: 0, dayKey: currentDayKey };
    }
    const parsed = JSON.parse(raw) as Partial<DuroodStorage>;
    const total = typeof parsed.total === 'number' && parsed.total >= 0 ? parsed.total : 0;
    const today =
      parsed.dayKey === currentDayKey && typeof parsed.today === 'number' && parsed.today >= 0
        ? parsed.today
        : 0;
    return { total, today, dayKey: currentDayKey };
  } catch {
    return { total: 0, today: 0, dayKey: currentDayKey };
  }
}

export function useDuroodCounter(currentDayKey: string) {
  const [state, setState] = useState<DuroodStorage>(() => readStoredState(currentDayKey));

  useEffect(() => {
    setState((prev) => {
      if (prev.dayKey === currentDayKey) return prev;
      return { total: prev.total, today: 0, dayKey: currentDayKey };
    });
  }, [currentDayKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  const sendDurood = useCallback(() => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate?.(10);
    }
    setState((prev) => ({
      total: prev.total + 1,
      today: prev.dayKey === currentDayKey ? prev.today + 1 : 1,
      dayKey: currentDayKey,
    }));
  }, [currentDayKey]);

  const resetToday = useCallback(() => {
    setState((prev) => ({
      total: Math.max(0, prev.total - prev.today),
      today: 0,
      dayKey: currentDayKey,
    }));
  }, [currentDayKey]);

  const resetAll = useCallback(() => {
    setState({
      total: 0,
      today: 0,
      dayKey: currentDayKey,
    });
  }, [currentDayKey]);

  return {
    totalCount: state.total,
    todayCount: state.today,
    sendDurood,
    resetToday,
    resetAll,
  };
}
