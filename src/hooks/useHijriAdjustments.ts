import { useCallback, useEffect, useState } from 'react';

export type HijriCountryView = 'india' | 'saudi';

export interface HijriAdjustments {
  indiaAdjust: number;
  saudiAdjust: number;
  activeCountry: HijriCountryView;
}

const HIJRI_ADJUST_STORAGE_KEY = 'jannat_ka_safar_hijri_adjust_v1';

const DEFAULT_HIJRI_ADJUSTMENTS: HijriAdjustments = {
  indiaAdjust: 0,
  saudiAdjust: 0,
  activeCountry: 'india',
};

function clampAdjust(val: unknown): number {
  if (typeof val !== 'number' || !Number.isFinite(val)) return 0;
  return Math.max(-3, Math.min(3, Math.trunc(val)));
}

function loadHijriAdjustments(): HijriAdjustments {
  try {
    const raw = window.localStorage.getItem(HIJRI_ADJUST_STORAGE_KEY);
    if (!raw) return DEFAULT_HIJRI_ADJUSTMENTS;
    const parsed = JSON.parse(raw) as Partial<HijriAdjustments>;
    return {
      indiaAdjust: clampAdjust(parsed.indiaAdjust),
      saudiAdjust: clampAdjust(parsed.saudiAdjust),
      activeCountry: parsed.activeCountry === 'saudi' ? 'saudi' : 'india',
    };
  } catch {
    return DEFAULT_HIJRI_ADJUSTMENTS;
  }
}

export function useHijriAdjustments() {
  const [adjustments, setAdjustments] = useState<HijriAdjustments>(loadHijriAdjustments);

  useEffect(() => {
    try {
      window.localStorage.setItem(HIJRI_ADJUST_STORAGE_KEY, JSON.stringify(adjustments));
    } catch {
      // Ignore storage quota errors
    }
  }, [adjustments]);

  const adjustCountry = useCallback((country: HijriCountryView, delta: -1 | 1) => {
    setAdjustments((prev) => {
      if (country === 'india') {
        return { ...prev, indiaAdjust: clampAdjust(prev.indiaAdjust + delta) };
      }
      return { ...prev, saudiAdjust: clampAdjust(prev.saudiAdjust + delta) };
    });
  }, []);

  const resetCountry = useCallback((country: HijriCountryView) => {
    setAdjustments((prev) => {
      if (country === 'india') return { ...prev, indiaAdjust: 0 };
      return { ...prev, saudiAdjust: 0 };
    });
  }, []);

  const setActiveCountry = useCallback((activeCountry: HijriCountryView) => {
    setAdjustments((prev) => ({ ...prev, activeCountry }));
  }, []);

  const resetAll = useCallback(() => {
    setAdjustments(DEFAULT_HIJRI_ADJUSTMENTS);
  }, []);

  return {
    indiaAdjust: adjustments.indiaAdjust,
    saudiAdjust: adjustments.saudiAdjust,
    activeCountry: adjustments.activeCountry,
    adjustCountry,
    resetCountry,
    setActiveCountry,
    resetAll,
  };
}
