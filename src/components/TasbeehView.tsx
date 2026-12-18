import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CircleDot,
  Fingerprint,
  Hand,
  RotateCcw,
  Vibrate,
} from 'lucide-react';
import {
  type BeadStringSize,
  DHIKR_OPTIONS,
  type DhikrId,
  TARGET_PRESETS,
  type TargetPreset,
  type TasbeehStyleMode,
  getDhikrById,
} from '../data/dhikrPresets';
import { BeadTasbeehCanvas } from './tasbeeh/BeadTasbeehCanvas';
import { BlindTapTasbeeh } from './tasbeeh/BlindTapTasbeeh';
import { DigitalRingCounter } from './tasbeeh/DigitalRingCounter';

interface TasbeehViewProps {
  selectedDhikr: DhikrId;
  customZikrText: string;
  currentCount: number;
  targetPreset: TargetPreset;
  customTarget: number;
  activeTarget: number | null;
  styleMode: TasbeehStyleMode;
  beadStringSize: BeadStringSize;
  vibrationEnabled: boolean;
  resetLocked: boolean;
  lifetimeTotal: number;
  onIncrement: () => void;
  onSelectDhikr: (dhikr: DhikrId) => void;
  onUpdateCustomZikrText: (text: string) => void;
  onSelectTargetPreset: (preset: TargetPreset) => void;
  onUpdateCustomTarget: (value: number) => void;
  onSelectStyleMode: (mode: TasbeehStyleMode) => void;
  onSelectBeadStringSize: (size: BeadStringSize) => void;
  onToggleVibration: () => void;
  onToggleResetLock: () => void;
  onResetCurrent: () => void;
}

const STYLE_MODES: Array<{
  id: TasbeehStyleMode;
  label: string;
  subtitle: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}> = [
  {
    id: 'beads',
    label: 'Daane Wali',
    subtitle: 'Bead Mala',
    icon: CircleDot,
  },
  {
    id: 'digital',
    label: 'Ungli Wali',
    subtitle: 'Finger Tally',
    icon: Fingerprint,
  },
  {
    id: 'blind',
    label: 'Blind-Tap',
    subtitle: 'Slide Pad',
    icon: Hand,
  },
];

export const TasbeehView: React.FC<TasbeehViewProps> = ({
  selectedDhikr,
  customZikrText,
  currentCount,
  targetPreset,
  customTarget,
  activeTarget,
  styleMode,
  beadStringSize,
  vibrationEnabled,
  resetLocked,
  lifetimeTotal,
  onIncrement,
  onSelectDhikr,
  onUpdateCustomZikrText,
  onSelectTargetPreset,
  onUpdateCustomTarget,
  onSelectStyleMode,
  onSelectBeadStringSize,
  onToggleVibration,
  onToggleResetLock,
  onResetCurrent,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [customDraft, setCustomDraft] = useState(String(customTarget));

  useEffect(() => {
    setCustomDraft(String(customTarget));
  }, [customTarget]);

  useEffect(() => {
    setConfirmingReset(false);
  }, [selectedDhikr, styleMode]);

  const activeOption = getDhikrById(selectedDhikr, customZikrText);
  const isTargetReached = activeTarget !== null && currentCount >= activeTarget;

  const handleConfirmReset = () => {
    onResetCurrent();
    setConfirmingReset(false);
  };

  const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCustomDraft(raw);
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed) && parsed >= 1) {
      onUpdateCustomTarget(parsed);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top 3-Style Tasbeeh Mode Switcher + Vibration Toggle */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-line bg-card p-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Tasbeeh interaction style"
          className="grid flex-1 grid-cols-3 gap-1.5"
        >
          {STYLE_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = styleMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectStyleMode(mode.id)}
                className={`flex min-h-[52px] items-center justify-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink/40'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${active ? 'text-gold' : 'text-brand-ink'}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">{mode.label}</div>
                  <div
                    className={`truncate text-[10px] font-medium ${
                      active ? 'text-on-brand/80' : 'text-muted'
                    }`}
                  >
                    {mode.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleVibration}
          aria-pressed={vibrationEnabled}
          className={`inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
            vibrationEnabled
              ? 'border-brand-ink bg-inset text-brand-ink'
              : 'border-line bg-card text-muted'
          }`}
        >
          <Vibrate
            className={`h-4 w-4 ${vibrationEnabled ? 'text-gold' : 'text-muted'}`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Vibration: {vibrationEnabled ? 'On' : 'Off'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Primary Interactive Tasbeeh Surface */}
        <section
          aria-labelledby="tasbeeh-heading"
          className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-line bg-card p-6 sm:p-8"
        >
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wide text-gold">
              Digital Tasbeeh · {STYLE_MODES.find((m) => m.id === styleMode)?.label}
            </p>
            <h2
              id="tasbeeh-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-ink"
            >
              {activeOption.label}
            </h2>
            <p
              className="mt-2 font-arabic text-3xl leading-relaxed text-brand-ink"
              lang="ar"
              dir="rtl"
            >
              {activeOption.arabic}
            </p>
            <p className="mt-0.5 text-xs font-medium text-muted">{activeOption.meaning}</p>
          </div>

          <div className="my-6">
            {styleMode === 'beads' && (
              <BeadTasbeehCanvas
                currentCount={currentCount}
                activeTarget={activeTarget}
                beadStringSize={beadStringSize}
                dhikrLabel={activeOption.label}
                onSelectBeadStringSize={onSelectBeadStringSize}
                onAdvanceBead={onIncrement}
              />
            )}

            {styleMode === 'digital' && (
              <DigitalRingCounter
                dhikrLabel={activeOption.label}
                currentCount={currentCount}
                activeTarget={activeTarget}
                resetLocked={resetLocked}
                onIncrement={onIncrement}
                onToggleResetLock={onToggleResetLock}
                onRequestReset={() => setConfirmingReset(true)}
              />
            )}

            {styleMode === 'blind' && (
              <BlindTapTasbeeh
                dhikrLabel={activeOption.label}
                dhikrArabic={activeOption.arabic}
                currentCount={currentCount}
                activeTarget={activeTarget}
                onIncrement={onIncrement}
              />
            )}

            {isTargetReached && activeTarget !== null && (
              <div
                role="status"
                aria-live="polite"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-brand-ink/30 bg-inset px-4 py-2 text-xs font-semibold text-brand-ink"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-gold"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>
                  Target of {activeTarget.toLocaleString()} reached — keep counting or reset
                </span>
              </div>
            )}
          </div>

          {/* Footer: Lifetime Count & Confirmation-Protected Reset */}
          <div className="border-t border-line pt-4">
            {confirmingReset ? (
              <div
                role="alertdialog"
                aria-label="Confirm count reset"
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <p className="text-xs font-semibold text-ink">
                  Reset {activeOption.label} count ({currentCount.toLocaleString()}) to 0?
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-danger-bg px-4 py-2 text-xs font-semibold text-on-brand transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger sm:flex-initial whitespace-nowrap cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-ink transition-colors duration-150 hover:border-brand-ink sm:flex-initial whitespace-nowrap cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div className="text-xs font-medium text-muted tabular-nums">
                  <span>All-time Tasbeeh</span>
                  <span aria-hidden="true" className="mx-1.5 text-gold">
                    ·
                  </span>
                  <span className="font-bold text-brand-ink">
                    {lifetimeTotal.toLocaleString()}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  disabled={currentCount === 0 || (styleMode === 'digital' && resetLocked)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-ink transition-colors duration-150 hover:border-brand-ink hover:text-brand-ink active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>{styleMode === 'digital' && resetLocked ? 'Locked' : 'Reset'}</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Dhikr & Target Configuration Panel */}
        <aside
          aria-label="Tasbeeh settings"
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-line bg-card p-6"
        >
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold tracking-tight text-ink">
                Select Zikr or Durood
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                Each phrase saves its own progress automatically.
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {DHIKR_OPTIONS.map((option) => {
                  const isSelected = option.id === selectedDhikr;
                  const displayLabel =
                    option.id === 'custom' && customZikrText.trim()
                      ? `Custom: ${customZikrText}`
                      : option.label;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onSelectDhikr(option.id)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink cursor-pointer ${
                        isSelected
                          ? 'border-brand bg-brand text-on-brand'
                          : 'border-line bg-inset text-ink hover:border-brand-ink/50'
                      }`}
                    >
                      <span className="text-sm font-semibold truncate">{displayLabel}</span>
                      <span
                        lang="ar"
                        dir="rtl"
                        className={`font-arabic text-base leading-none shrink-0 ${
                          isSelected ? 'text-gold' : 'text-brand-ink'
                        }`}
                      >
                        {option.arabic}
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedDhikr === 'custom' && (
                <div className="mt-3">
                  <label
                    htmlFor="custom-zikr-phrase"
                    className="block text-xs font-semibold text-ink"
                  >
                    Custom Zikr Phrase
                  </label>
                  <input
                    id="custom-zikr-phrase"
                    type="text"
                    maxLength={80}
                    value={customZikrText}
                    onChange={(e) => onUpdateCustomZikrText(e.target.value)}
                    placeholder="Enter custom Zikr or Durood…"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-inset px-3 py-2 text-sm font-semibold text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="border-t border-line pt-5">
              <h3 className="text-sm font-bold tracking-tight text-ink">Target Count</h3>
              <p className="mt-0.5 text-xs text-muted">
                Choose 33, 99, 100, 1000, Open, or a custom number.
              </p>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {TARGET_PRESETS.map((preset) => {
                  const isActive = preset.id === targetPreset;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectTargetPreset(preset.id)}
                      aria-pressed={isActive}
                      className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'border-gold bg-brand text-on-brand'
                          : 'border-line bg-inset text-ink hover:border-brand-ink/50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              {targetPreset === 'custom' && (
                <div className="mt-3 flex items-center gap-3">
                  <label
                    htmlFor="custom-tasbeeh-target"
                    className="text-xs font-semibold text-ink whitespace-nowrap"
                  >
                    Custom target
                  </label>
                  <input
                    id="custom-tasbeeh-target"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={99999}
                    value={customDraft}
                    onChange={handleCustomInputChange}
                    className="min-h-[44px] w-full rounded-xl border border-line bg-inset px-3 py-2 text-sm font-semibold text-ink tabular-nums focus:border-brand-ink focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            Counts, Tasbeeh style, vibration preference, and custom Zikr are stored locally on
            your device across refreshes and offline use.
          </div>
        </aside>
      </div>
    </div>
  );
};
