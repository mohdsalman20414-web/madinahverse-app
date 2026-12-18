import React from 'react';
import { Headphones, Pause, Play, SkipForward, X } from 'lucide-react';
import type { NaatTrack } from '../data/naatLibraryData';
import type { NaatPlaybackState } from '../hooks/useNaatPlayer';

interface NaatMiniPlayerBarProps {
  track: NaatTrack | null;
  playbackState: NaatPlaybackState;
  visible: boolean;
  onTogglePlayPause: () => void;
  onNext: () => void;
  onOpenNaatLibrary: () => void;
  onStop: () => void;
}

export const NaatMiniPlayerBar: React.FC<NaatMiniPlayerBarProps> = ({
  track,
  playbackState,
  visible,
  onTogglePlayPause,
  onNext,
  onOpenNaatLibrary,
  onStop,
}) => {
  if (!visible || !track || playbackState === 'idle') {
    return null;
  }

  const isPlaying = playbackState === 'playing';

  return (
    <div
      role="region"
      aria-label="Background Naat player"
      className="border-b border-line bg-inset"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:px-6">
        <button
          type="button"
          onClick={onOpenNaatLibrary}
          className="flex min-h-[40px] min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand text-gold">
            <Headphones className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold text-ink">
              {track.title}
            </span>
            <span className="block truncate text-[11px] font-medium text-brand-ink">
              {track.reciterName}
            </span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onTogglePlayPause}
            aria-label={isPlaying ? 'Pause Naat' : 'Play Naat'}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-gold hover:bg-brand-deep cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" strokeWidth={2.2} />
            ) : (
              <Play className="h-4 w-4" strokeWidth={2.2} />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Next Naat"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-brand-ink hover:border-brand-ink cursor-pointer"
          >
            <SkipForward className="h-4 w-4" strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={onStop}
            aria-label="Close background player"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-muted hover:border-danger hover:text-danger cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
};
