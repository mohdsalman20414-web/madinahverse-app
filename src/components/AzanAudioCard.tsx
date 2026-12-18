import React from 'react';
import { Bell, BellOff, Info, Pause, Play, Square, Volume2, VolumeX, WifiOff } from 'lucide-react';
import { AZAN_SOURCES, type AzanSourceId, findAzanSourceById } from '../data/azanSources';
import type { AzanActiveMode, AzanPlaybackState, AzanPrayerAlerts } from '../hooks/useAzanAlerts';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { PrayerId, PrayerTimeEntry } from '../utils/prayerTimes';

interface AzanAudioCardProps {
  prayers: PrayerTimeEntry[];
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
  onPlay: () => void;
  onPause: () => void;
  onStop: () => void;
  onTestAzan: () => void;
  onToggleMute: () => void;
  onSelectSource: (sourceId: AzanSourceId) => void;
  onTogglePrayerAlert: (prayerId: PrayerId) => void;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export const AzanAudioCard: React.FC<AzanAudioCardProps> = ({
  prayers,
  selectedSourceId,
  alerts,
  playbackState,
  activeMode,
  activeLabel,
  isMuted,
  statusMessage,
  progress,
  currentTimeSec,
  durationSec,
  onPlay,
  onPause,
  onStop,
  onTestAzan,
  onToggleMute,
  onSelectSource,
  onTogglePrayerAlert,
}) => {
  const isOnline = useOnlineStatus();
  const activeSource = findAzanSourceById(selectedSourceId);
  const enabledCount = prayers.filter((p) => alerts[p.id]).length;
  const isPlayingOrBuffering = playbackState === 'playing' || playbackState === 'buffering';
  const canStop = playbackState !== 'idle';

  let statusHeading = activeSource.label;
  if (playbackState === 'buffering') {
    statusHeading = 'Loading Azan Recording…';
  } else if (playbackState === 'playing') {
    statusHeading =
      activeMode === 'fallback-stream'
        ? `Playing Alternate Recording · ${activeLabel}`
        : `Playing · ${activeLabel}`;
  } else if (playbackState === 'paused') {
    statusHeading = `Paused · ${activeLabel}`;
  }

  return (
    <section
      aria-labelledby="azan-audio-heading"
      className="rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      {/* Header + Test Azan CTA */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold">
            Original Muezzin Recordings &amp; Alerts
          </p>
          <h2
            id="azan-audio-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-ink"
          >
            Azan Audio &amp; Alerts
          </h2>
          <p className="mt-1 text-xs font-medium text-muted tabular-nums">
            {enabledCount} of {prayers.length} daily prayers enabled
            <span aria-hidden="true" className="mx-1.5 text-gold">
              ·
            </span>
            <span>Saved locally</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onTestAzan}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors duration-150 hover:bg-brand-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          <span>Test Azan</span>
        </button>
      </div>

      {/* Audio Source Selector + Play / Pause / Stop / Mute Bar */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label htmlFor="azan-source-select" className="block text-xs font-semibold text-muted">
            Azan Recording
          </label>
          <select
            id="azan-source-select"
            value={selectedSourceId}
            onChange={(e) => onSelectSource(e.target.value as AzanSourceId)}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-inset px-3 py-2 text-sm font-semibold text-ink focus:border-brand-ink focus:outline-none"
          >
            {AZAN_SOURCES.map((source) => (
              <option key={source.id} value={source.id}>
                {source.label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-muted">{activeSource.subtitle}</p>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-line bg-inset p-4">
          {!isOnline && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-gold/50 bg-card px-3 py-2 text-xs text-muted">
              <WifiOff className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
              <span>Offline — streaming Azan audio requires an internet connection.</span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-brand-ink truncate">{statusHeading}</span>
            <span className="text-xs font-semibold text-muted tabular-nums">
              {`${formatSeconds(currentTimeSec)} / ${formatSeconds(durationSec)}`}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-line"
          >
            <div
              className="h-full bg-brand-ink transition-[width] duration-150"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onPlay}
              disabled={playbackState === 'playing' || playbackState === 'buffering'}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-50 cursor-pointer"
            >
              <Play className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
              <span>{playbackState === 'paused' ? 'Resume' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={onPause}
              disabled={!isPlayingOrBuffering}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-ink disabled:opacity-45 cursor-pointer"
            >
              <Pause className="h-4 w-4 text-brand-ink" strokeWidth={2} aria-hidden="true" />
              <span>Pause</span>
            </button>

            <button
              type="button"
              onClick={onStop}
              disabled={!canStop}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-ink disabled:opacity-45 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5 text-muted" strokeWidth={2} aria-hidden="true" />
              <span>Stop</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? 'Unmute Azan audio' : 'Mute Azan audio'}
              className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isMuted
                  ? 'border-gold bg-brand text-on-brand'
                  : 'border-line bg-card text-ink hover:border-brand-ink'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-brand-ink" strokeWidth={2} aria-hidden="true" />
              )}
              <span>{isMuted ? 'Muted' : 'Mute'}</span>
            </button>
          </div>
        </div>
      </div>

      {statusMessage && (
        <p
          role="status"
          className="mt-4 rounded-xl border border-gold/45 bg-inset px-4 py-3 text-xs font-medium leading-relaxed text-ink"
        >
          {statusMessage}
        </p>
      )}

      {/* Per-Prayer Azan Alert Toggles */}
      <div className="mt-6 border-t border-line pt-5">
        <h3 className="text-xs font-bold tracking-wide text-brand-ink">
          Per-Prayer Azan Alerts
        </h3>
        <p className="mt-1 text-xs text-muted">
          Choose which daily prayers play the selected Azan recording when their scheduled time arrives.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {prayers.map((prayer) => {
            const enabled = alerts[prayer.id];
            return (
              <button
                key={prayer.id}
                type="button"
                onClick={() => onTogglePrayerAlert(prayer.id)}
                aria-pressed={enabled}
                className={`flex min-h-[56px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  enabled
                    ? 'border-brand-ink bg-inset'
                    : 'border-line bg-card opacity-75 hover:opacity-100'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-ink">{prayer.name}</div>
                  <div className="text-xs font-medium text-muted tabular-nums">
                    {prayer.formatted}
                  </div>
                </div>

                <span className="flex items-center gap-1.5 shrink-0">
                  {enabled ? (
                    <Bell className="h-4 w-4 text-brand-ink" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <BellOff className="h-4 w-4 text-muted" strokeWidth={2} aria-hidden="true" />
                  )}
                  <span
                    className={`text-[11px] font-bold ${
                      enabled ? 'text-brand-ink' : 'text-muted'
                    }`}
                  >
                    {enabled ? 'ON' : 'OFF'}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Browser Autoplay & Background Notice */}
      <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-line bg-inset px-4 py-3 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
        <p>
          <span className="font-semibold text-ink">Browser Audio Note:</span> Mobile and
          desktop browsers require at least one tap (such as <span className="font-semibold text-brand-ink">Test Azan</span> or <span className="font-semibold text-brand-ink">Play</span>), an active internet connection for external Azan streams, and keeping Jannat Ka Safar open for live prayer-time playback.
        </p>
      </div>
    </section>
  );
};
