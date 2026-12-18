import { useCallback, useEffect, useState } from 'react';
import { SUNNAH_HABITS } from '../data/sunnahHabits';

const SUNNAH_STORAGE_KEY = 'jannat_ka_safar_sunnah_v1';

interface SunnahStorage {
  dayKey: string;
  completedIds: string[];
}

function loadSunnahState(currentDayKey: string): SunnahStorage {
  try {
    const raw = window.localStorage.getItem(SUNNAH_STORAGE_KEY);
    if (!raw) return { dayKey: currentDayKey, completedIds: [] };

    const parsed = JSON.parse(raw) as Partial<SunnahStorage>;
    if (parsed.dayKey !== currentDayKey || !Array.isArray(parsed.completedIds)) {
      return { dayKey: currentDayKey, completedIds: [] };
    }

    const validIds = new Set(SUNNAH_HABITS.map((h) => h.id));
    const filtered = parsed.completedIds.filter(
      (id): id is string => typeof id === 'string' && validIds.has(id),
    );
    return { dayKey: currentDayKey, completedIds: filtered };
  } catch {
    return { dayKey: currentDayKey, completedIds: [] };
  }
}

export function useSunnahChecklist(currentDayKey: string) {
  const [state, setState] = useState<SunnahStorage>(() => loadSunnahState(currentDayKey));

  useEffect(() => {
    setState((prev) => {
      if (prev.dayKey === currentDayKey) return prev;
      return { dayKey: currentDayKey, completedIds: [] };
    });
  }, [currentDayKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SUNNAH_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleHabit = useCallback(
    (habitId: string) => {
      setState((prev) => {
        const baseIds = prev.dayKey === currentDayKey ? prev.completedIds : [];
        const exists = baseIds.includes(habitId);
        const nextIds = exists
          ? baseIds.filter((id) => id !== habitId)
          : [...baseIds, habitId];
        return { dayKey: currentDayKey, completedIds: nextIds };
      });
    },
    [currentDayKey],
  );

  const resetToday = useCallback(() => {
    setState({ dayKey: currentDayKey, completedIds: [] });
  }, [currentDayKey]);

  return {
    completedIds: state.completedIds,
    completedCount: state.completedIds.length,
    totalCount: SUNNAH_HABITS.length,
    toggleHabit,
    resetToday,
  };
}
