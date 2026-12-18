import React from 'react';
import {
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Square,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { QURAN_RECITERS, type ReciterId } from '../data/reciters';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { AudioTrackItem } from '../hooks/useQuranAudio';

interface QuranAudioBarProps {
  title: string;
  tracksCount: number;
  activeTrack: AudioTrackItem | null;
  activeIndex: number;
  reciterId: ReciterId;
  isPlaying: boolean;
  isBuffering: boolean;
  isMuted: boolean;
  autoAdvance: boolean;
  verseProgress: number;
  audioError: string | null;
  onTogglePlayPause: () => void;
  onStopAudio: () => void;
  onToggleMute: () => void;
  onPrevVerse: () => void;
  onNextVerse: () => void;
  onSelectReciter: (id: ReciterId) => void;
  onToggleAutoAdvance: () => void;
}

export const QuranAudioBar: React.FC<QuranAudioBarProps> = ({
  title,
  tracksCount,
  activeTrack,
  activeIndex,
  reciterId,
  isPlaying,
  isBuffering,
  isMuted,
  autoAdvance,
  verseProgress,
  audioError,
  onTogglePlayPause,
  onStopAudio,
  onToggleMute,
  onPrevVerse,
  onNextVerse,
  onSelectReciter,
  onToggleAutoAdvance,
}) => {
  const isOnline = useOnlineStatus();
  if (tracksCount === 0) return null;

  const overallProgress =
    tracksCount > 0 ? Math.min(1, (activeIndex + verseProgress) / tracksCount) : 0;

  let playButtonLabel = 'Play Tilawat';
  if (isBuffering) {
    playButtonLabel = 'Loading';
  } else if (isPlaying) {
    playButtonLabel = 'Pause';
  }

  return (
    <div
      aria-label="Quran recitation audio player"
      className="border-b border-line bg-brand p-4 text-on-brand sm:px-6 sm:py-5"
    >
      <div className="flex flex-col gap-3.5">
        {/* Top Row: Playback Controls + Active Track */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onTogglePlayPause}
              disabled={tracksCount === 0}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gold px-4 py-2 text-xs font-bold text-brand-deep transition-transform duration-150 hover:bg-gold-hover active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              {isBuffering && (
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.2} aria-hidden="true" />
              )}
              {!isBuffering && isPlaying && (
                <Pause className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              )}
              {!isBuffering && !isPlaying && (
                <Play className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              )}
              <span>{playButtonLabel}</span>
            </button>

            <button
              type="button"
              onClick={onStopAudio}
              disabled={!isPlaying && !isBuffering && verseProgress === 0}
              aria-label="Stop Tilawat"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-gold/40 bg-brand-deep px-3 py-2 text-xs font-semibold text-on-brand transition-colors hover:border-gold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <Square className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} aria-hidden="true" />
              <span>Stop</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={isMuted}
              aria-label={isMuted ? 'Unmute Tilawat audio' : 'Mute Tilawat audio'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border px-3 transition-colors cursor-pointer ${
                isMuted
                  ? 'border-gold bg-gold text-brand-deep'
                  : 'border-gold/40 bg-brand-deep text-on-brand hover:border-gold'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 text-gold" strokeWidth={2.2} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onPrevVerse}
              disabled={activeIndex <= 0}
              aria-label="Previous verse"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gold/40 bg-brand-deep text-on-brand transition-colors hover:border-gold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <SkipBack className="h-4 w-4" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={onNextVerse}
              disabled={activeIndex >= tracksCount - 1}
              aria-label="Next verse"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-gold/40 bg-brand-deep text-on-brand transition-colors hover:border-gold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            >
              <SkipForward className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-medium text-on-brand/90 tabular-nums">
            <Volume2 className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>
              {activeTrack
                ? `${activeTrack.surahName} · Ayah ${activeTrack.ayahNumber}`
                : title}
            </span>
            <span aria-hidden="true" className="text-gold">
              ·
            </span>
            <span className="font-semibold text-gold">
              {activeIndex + 1} / {tracksCount}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-brand-deep border border-gold/30"
          role="progressbar"
          aria-valuenow={activeIndex + 1}
          aria-valuemin={1}
          aria-valuemax={tracksCount}
          aria-label="Recitation progress"
        >
          <div
            className="h-full origin-left rounded-full bg-gold transition-transform duration-150"
            style={{ transform: `scaleX(${overallProgress})` }}
          />
        </div>

        {/* Bottom Row: Reciter Selector & Auto-Advance */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 flex-1">
            <label
              htmlFor="reciter-select"
              className="text-xs font-semibold text-on-brand/80 whitespace-nowrap"
            >
              Reciter
            </label>
            <select
              id="reciter-select"
              value={reciterId}
              onChange={(e) => onSelectReciter(e.target.value as ReciterId)}
              className="min-h-[40px] w-full max-w-xs rounded-xl border border-gold/40 bg-brand-deep px-3 py-1.5 text-xs font-semibold text-on-brand focus:border-gold focus:outline-none"
            >
              {QURAN_RECITERS.map((reciter) => (
                <option key={reciter.id} value={reciter.id}>
                  {reciter.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleAutoAdvance}
            aria-pressed={autoAdvance}
            className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer ${
              autoAdvance
                ? 'border-gold bg-brand-deep text-gold'
                : 'border-gold/35 bg-brand-deep text-on-brand/75'
            }`}
          >
            Auto-Advance: {autoAdvance ? 'On' : 'Off'}
          </button>
        </div>

        {!isOnline && !audioError && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-gold/50 bg-brand-deep px-3.5 py-2.5 text-xs font-medium text-on-brand"
          >
            <WifiOff className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>
              Offline — Quran text remains readable offline; live audio Tilawat requires internet.
            </span>
          </div>
        )}

        {audioError && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl border border-gold/50 bg-brand-deep px-3.5 py-2.5 text-xs font-medium text-on-brand"
          >
            <WifiOff className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{audioError}</span>
          </div>
        )}
      </div>
    </div>
  );
};
