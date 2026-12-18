import React, { useMemo } from 'react';
import { Clock, Compass, Repeat } from 'lucide-react';
import type { AzanSourceId } from '../data/azanSources';
import type {
  BeadStringSize,
  DhikrId,
  TargetPreset,
  TasbeehStyleMode,
} from '../data/dhikrPresets';
import type { AzanActiveMode, AzanPlaybackState, AzanPrayerAlerts } from '../hooks/useAzanAlerts';
import type { PrayerLocation, ResolvedLocationMeta } from '../hooks/usePrayerSettings';
import type { WorshipSection } from '../types/navigation';
import {
  type AsrMethod,
  type PrayerId,
  type PrayerOffsets,
  computeDailyPrayerTimes,
  getTimeZoneOffsetHours,
} from '../utils/prayerTimes';
import { AzanAudioCard } from './AzanAudioCard';
import { NamazCountdownMeter } from './NamazCountdownMeter';
import { NamazScheduleTable } from './NamazScheduleTable';
import { PrayerTimesCard } from './PrayerTimesCard';
import { QiblaCard } from './QiblaCard';
import { TasbeehView } from './TasbeehView';

interface WorshipViewProps {
  activeSection: WorshipSection;
  onSelectSection: (section: WorshipSection) => void;
  tasbeeh: {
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
    increment: () => void;
    selectDhikr: (dhikr: DhikrId) => void;
    updateCustomZikrText: (text: string) => void;
    selectTargetPreset: (preset: TargetPreset) => void;
    updateCustomTarget: (value: number) => void;
    selectStyleMode: (mode: TasbeehStyleMode) => void;
    selectBeadStringSize: (size: BeadStringSize) => void;
    toggleVibration: () => void;
    toggleResetLock: () => void;
    resetCurrent: () => void;
  };
  prayerSettings: {
    location: PrayerLocation;
    asrMethod: AsrMethod;
    offsets: PrayerOffsets;
    selectCity: (cityId: string) => void;
    setGpsLocation: (lat: number, lng: number, meta?: ResolvedLocationMeta) => void;
    setCustomCoordinates: (lat: number, lng: number, tzOffset: number, customLabel?: string) => void;
    setAsrMethod: (method: AsrMethod) => void;
    adjustPrayerOffset: (prayerId: PrayerId, delta: number) => void;
    resetOffsets: () => void;
  };
  azanAlerts: {
    selectedSourceId: AzanSourceId;
    alerts: AzanPrayerAlerts;
    playbackState: AzanPlaybackState;
    activeMode: AzanActiveMode;
    activeLabel: string;
    isMuted: boolean;
    statusMessage: string | null;
    progress: number;
    currentTimeSec: number;
    durationSec: number;
    playAzan: (label?: string) => void;
    pauseAzan: () => void;
    stopAzan: () => void;
    testAzan: () => void;
    toggleMute: () => void;
    setSelectedSourceId: (sourceId: AzanSourceId) => void;
    togglePrayerAlert: (prayerId: PrayerId) => void;
  };
}

const WORSHIP_TABS: Array<{
  id: WorshipSection;
  label: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}> = [
  { id: 'tasbeeh', label: 'Tasbeeh', icon: Repeat },
  { id: 'prayers', label: 'Prayer Times & Azan', icon: Clock },
  { id: 'qibla', label: 'Qibla', icon: Compass },
];

export const WorshipView: React.FC<WorshipViewProps> = ({
  activeSection,
  onSelectSection,
  tasbeeh,
  prayerSettings,
  azanAlerts,
}) => {
  const today = new Date();
  const tzOffsetHours = prayerSettings.location.timeZone
    ? getTimeZoneOffsetHours(prayerSettings.location.timeZone, today)
    : prayerSettings.location.manualTzOffset;

  const dailyPrayers = useMemo(
    () =>
      computeDailyPrayerTimes({
        date: today,
        lat: prayerSettings.location.lat,
        lng: prayerSettings.location.lng,
        timeZoneOffsetHours: tzOffsetHours,
        asrMethod: prayerSettings.asrMethod,
        offsets: prayerSettings.offsets,
      }),
    [
      today.toDateString(),
      prayerSettings.location.lat,
      prayerSettings.location.lng,
      tzOffsetHours,
      prayerSettings.asrMethod,
      prayerSettings.offsets,
    ],
  );

  return (
    <div>
      <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
        <div
          role="tablist"
          aria-label="Worship tools"
          className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line bg-card p-1.5"
        >
          {WORSHIP_TABS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectSection(item.id)}
                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:bg-inset hover:text-ink'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-gold' : 'text-muted'
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSection === 'tasbeeh' && (
        <TasbeehView
          selectedDhikr={tasbeeh.selectedDhikr}
          customZikrText={tasbeeh.customZikrText}
          currentCount={tasbeeh.currentCount}
          targetPreset={tasbeeh.targetPreset}
          customTarget={tasbeeh.customTarget}
          activeTarget={tasbeeh.activeTarget}
          styleMode={tasbeeh.styleMode}
          beadStringSize={tasbeeh.beadStringSize}
          vibrationEnabled={tasbeeh.vibrationEnabled}
          resetLocked={tasbeeh.resetLocked}
          lifetimeTotal={tasbeeh.lifetimeTotal}
          onIncrement={tasbeeh.increment}
          onSelectDhikr={tasbeeh.selectDhikr}
          onUpdateCustomZikrText={tasbeeh.updateCustomZikrText}
          onSelectTargetPreset={tasbeeh.selectTargetPreset}
          onUpdateCustomTarget={tasbeeh.updateCustomTarget}
          onSelectStyleMode={tasbeeh.selectStyleMode}
          onSelectBeadStringSize={tasbeeh.selectBeadStringSize}
          onToggleVibration={tasbeeh.toggleVibration}
          onToggleResetLock={tasbeeh.toggleResetLock}
          onResetCurrent={tasbeeh.resetCurrent}
        />
      )}

      {activeSection === 'prayers' && (
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:py-8">
          <NamazCountdownMeter
            location={prayerSettings.location}
            asrMethod={prayerSettings.asrMethod}
            offsets={prayerSettings.offsets}
            variant="prayer"
          />

          <PrayerTimesCard
            location={prayerSettings.location}
            asrMethod={prayerSettings.asrMethod}
            offsets={prayerSettings.offsets}
            onSelectCity={prayerSettings.selectCity}
            onSetGpsLocation={prayerSettings.setGpsLocation}
            onSetCustomCoordinates={prayerSettings.setCustomCoordinates}
            onSetAsrMethod={prayerSettings.setAsrMethod}
            onAdjustOffset={prayerSettings.adjustPrayerOffset}
            onResetOffsets={prayerSettings.resetOffsets}
          />

          <NamazScheduleTable
            location={prayerSettings.location}
            asrMethod={prayerSettings.asrMethod}
            offsets={prayerSettings.offsets}
          />

          <AzanAudioCard
            prayers={dailyPrayers}
            selectedSourceId={azanAlerts.selectedSourceId}
            alerts={azanAlerts.alerts}
            playbackState={azanAlerts.playbackState}
            activeMode={azanAlerts.activeMode}
            activeLabel={azanAlerts.activeLabel}
            isMuted={azanAlerts.isMuted}
            statusMessage={azanAlerts.statusMessage}
            progress={azanAlerts.progress}
            currentTimeSec={azanAlerts.currentTimeSec}
            durationSec={azanAlerts.durationSec}
            onPlay={() => azanAlerts.playAzan()}
            onPause={azanAlerts.pauseAzan}
            onStop={azanAlerts.stopAzan}
            onTestAzan={azanAlerts.testAzan}
            onToggleMute={azanAlerts.toggleMute}
            onSelectSource={azanAlerts.setSelectedSourceId}
            onTogglePrayerAlert={azanAlerts.togglePrayerAlert}
          />
        </div>
      )}

      {activeSection === 'qibla' && (
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
          <QiblaCard
            location={prayerSettings.location}
            onSelectCity={prayerSettings.selectCity}
            onSetGpsLocation={prayerSettings.setGpsLocation}
            onSetCustomCoordinates={prayerSettings.setCustomCoordinates}
          />
        </div>
      )}
    </div>
  );
};
