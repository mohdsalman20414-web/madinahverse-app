import { useCallback, useEffect, useState } from 'react';
import {
  type BeadStringSize,
  type DhikrId,
  type TargetPreset,
  type TasbeehStyleMode,
  resolveTargetValue,
} from '../data/dhikrPresets';

const TASBEEH_STORAGE_KEY = 'jannat_ka_safar_tasbeeh_v1';

interface TasbeehState {
  selectedDhikr: DhikrId;
  customZikrText: string;
  countsByDhikr: Record<DhikrId, number>;
  targetPreset: TargetPreset;
  customTarget: number;
  styleMode: TasbeehStyleMode;
  beadStringSize: BeadStringSize;
  vibrationEnabled: boolean;
  resetLocked: boolean;
  lifetimeTotal: number;
}

const DEFAULT_COUNTS: Record<DhikrId, number> = {
  subhanallah: 0,
  alhamdulillah: 0,
  allahuakbar: 0,
  astaghfirullah: 0,
  durood: 0,
  custom: 0,
};

const DEFAULT_STATE: TasbeehState = {
  selectedDhikr: 'subhanallah',
  customZikrText: 'Ya Hayyu Ya Qayyum',
  countsByDhikr: { ...DEFAULT_COUNTS },
  targetPreset: '33',
  customTarget: 50,
  styleMode: 'beads',
  beadStringSize: 33,
  vibrationEnabled: true,
  resetLocked: false,
  lifetimeTotal: 0,
};

function isValidDhikrId(value: unknown): value is DhikrId {
  return (
    value === 'subhanallah' ||
    value === 'alhamdulillah' ||
    value === 'allahuakbar' ||
    value === 'astaghfirullah' ||
    value === 'durood' ||
    value === 'custom'
  );
}

function isValidTargetPreset(value: unknown): value is TargetPreset {
  return (
    value === '33' ||
    value === '99' ||
    value === '100' ||
    value === '1000' ||
    value === 'open' ||
    value === 'custom'
  );
}

function isValidStyleMode(value: unknown): value is TasbeehStyleMode {
  return value === 'beads' || value === 'digital' || value === 'blind';
}

function sanitizeCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.floor(value);
}

function loadTasbeehState(): TasbeehState {
  try {
    const raw = window.localStorage.getItem(TASBEEH_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed = JSON.parse(raw) as Partial<Omit<TasbeehState, 'targetPreset'>> & {
      targetPreset?: unknown;
    };
    const rawCounts = (parsed.countsByDhikr ?? {}) as Partial<Record<DhikrId, unknown>>;
    const rawPreset: unknown = parsed.targetPreset;
    const migratedPreset = rawPreset === 'unlimited' ? 'open' : rawPreset;

    return {
      selectedDhikr: isValidDhikrId(parsed.selectedDhikr)
        ? parsed.selectedDhikr
        : DEFAULT_STATE.selectedDhikr,
      customZikrText:
        typeof parsed.customZikrText === 'string' && parsed.customZikrText.trim().length > 0
          ? parsed.customZikrText.slice(0, 80)
          : DEFAULT_STATE.customZikrText,
      countsByDhikr: {
        subhanallah: sanitizeCount(rawCounts.subhanallah),
        alhamdulillah: sanitizeCount(rawCounts.alhamdulillah),
        allahuakbar: sanitizeCount(rawCounts.allahuakbar),
        astaghfirullah: sanitizeCount(rawCounts.astaghfirullah),
        durood: sanitizeCount(rawCounts.durood),
        custom: sanitizeCount(rawCounts.custom),
      },
      targetPreset: isValidTargetPreset(migratedPreset)
        ? migratedPreset
        : DEFAULT_STATE.targetPreset,
      customTarget: Math.max(1, Math.min(99999, sanitizeCount(parsed.customTarget) || 50)),
      styleMode: isValidStyleMode(parsed.styleMode) ? parsed.styleMode : DEFAULT_STATE.styleMode,
      beadStringSize: parsed.beadStringSize === 99 ? 99 : 33,
      vibrationEnabled:
        typeof parsed.vibrationEnabled === 'boolean' ? parsed.vibrationEnabled : true,
      resetLocked: typeof parsed.resetLocked === 'boolean' ? parsed.resetLocked : false,
      lifetimeTotal: sanitizeCount(parsed.lifetimeTotal),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useTasbeehCounter() {
  const [state, setState] = useState<TasbeehState>(loadTasbeehState);

  useEffect(() => {
    try {
      window.localStorage.setItem(TASBEEH_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const currentCount = state.countsByDhikr[state.selectedDhikr];
  const activeTarget = resolveTargetValue(state.targetPreset, state.customTarget);

  const increment = useCallback(() => {
    setState((prev) => {
      const dhikr = prev.selectedDhikr;
      const nextCount = prev.countsByDhikr[dhikr] + 1;
      const target = resolveTargetValue(prev.targetPreset, prev.customTarget);

      if (prev.vibrationEnabled && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        const isMilestone =
          nextCount === 33 ||
          nextCount === 99 ||
          nextCount === 100 ||
          nextCount === 1000 ||
          (target !== null && nextCount === target) ||
          nextCount % 100 === 0;
        navigator.vibrate?.(isMilestone ? [32, 40, 52] : 12);
      }

      return {
        ...prev,
        countsByDhikr: {
          ...prev.countsByDhikr,
          [dhikr]: nextCount,
        },
        lifetimeTotal: prev.lifetimeTotal + 1,
      };
    });
  }, []);

  const selectDhikr = useCallback((dhikr: DhikrId) => {
    setState((prev) => ({
      ...prev,
      selectedDhikr: dhikr,
    }));
  }, []);

  const updateCustomZikrText = useCallback((text: string) => {
    setState((prev) => ({
      ...prev,
      selectedDhikr: 'custom',
      customZikrText: text.slice(0, 80),
    }));
  }, []);

  const selectTargetPreset = useCallback((preset: TargetPreset) => {
    setState((prev) => ({
      ...prev,
      targetPreset: preset,
    }));
  }, []);

  const updateCustomTarget = useCallback((nextValue: number) => {
    const clamped = Math.max(1, Math.min(99999, Math.floor(nextValue) || 1));
    setState((prev) => ({
      ...prev,
      targetPreset: 'custom',
      customTarget: clamped,
    }));
  }, []);

  const selectStyleMode = useCallback((styleMode: TasbeehStyleMode) => {
    setState((prev) => ({ ...prev, styleMode }));
  }, []);

  const selectBeadStringSize = useCallback((beadStringSize: BeadStringSize) => {
    setState((prev) => ({ ...prev, beadStringSize }));
  }, []);

  const toggleVibration = useCallback(() => {
    setState((prev) => ({ ...prev, vibrationEnabled: !prev.vibrationEnabled }));
  }, []);

  const toggleResetLock = useCallback(() => {
    setState((prev) => ({ ...prev, resetLocked: !prev.resetLocked }));
  }, []);

  const resetCurrent = useCallback(() => {
    setState((prev) => ({
      ...prev,
      countsByDhikr: {
        ...prev.countsByDhikr,
        [prev.selectedDhikr]: 0,
      },
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState({
      ...DEFAULT_STATE,
      countsByDhikr: { ...DEFAULT_COUNTS },
    });
  }, []);

  return {
    selectedDhikr: state.selectedDhikr,
    customZikrText: state.customZikrText,
    currentCount,
    targetPreset: state.targetPreset,
    customTarget: state.customTarget,
    activeTarget,
    styleMode: state.styleMode,
    beadStringSize: state.beadStringSize,
    vibrationEnabled: state.vibrationEnabled,
    resetLocked: state.resetLocked,
    lifetimeTotal: state.lifetimeTotal,
    increment,
    selectDhikr,
    updateCustomZikrText,
    selectTargetPreset,
    updateCustomTarget,
    selectStyleMode,
    selectBeadStringSize,
    toggleVibration,
    toggleResetLock,
    resetCurrent,
    resetAll,
  };
}
