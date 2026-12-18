import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Headphones,
  Heart,
  Lock,
  Pause,
  Play,
  Radio,
  Repeat,
  Repeat1,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Square,
  Trash2,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import {
  NAAT_LIBRARY_TRACKS,
  type NaatReciter,
  type NaatTrack,
  PAKISTANI_NAAT_RECITERS,
} from '../data/naatLibraryData';
import type { NaatPlaybackState, NaatRepeatMode } from '../hooks/useNaatPlayer';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface NaatLibraryCardProps {
  player: {
    currentTrack: NaatTrack | null;
    playbackState: NaatPlaybackState;
    repeatMode: NaatRepeatMode;
    currentTimeSec: number;
    durationSec: number;
    errorMessage: string | null;
    favoriteIds: string[];
    isFavorite: (trackId: string) => boolean;
    toggleFavorite: (trackId: string) => void;
    playTrack: (track: NaatTrack, queue?: NaatTrack[]) => Promise<void>;
    togglePlayPause: (fallbackTrack?: NaatTrack) => Promise<void>;
    stopPlayback: () => void;
    playNext: () => void;
    playPrevious: () => void;
    cycleRepeatMode: () => void;
    seekTo: (seconds: number) => void;
  };
  offlineAudio: {
    savedIds: string[];
    busyTrackId: string | null;
    offlineError: string | null;
    clearOfflineError: () => void;
    isTrackSaved: (trackId: string) => boolean;
    saveTrackOffline: (track: NaatTrack) => Promise<boolean>;
    downloadTrackFile: (track: NaatTrack) => Promise<boolean>;
    removeOfflineTrack: (track: NaatTrack) => Promise<void>;
  };
}

function formatAudioTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const NaatLibraryCard: React.FC<NaatLibraryCardProps> = ({
  player,
  offlineAudio,
}) => {
  const isOnline = useOnlineStatus();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReciterId, setSelectedReciterId] = useState<string>('all');
  const [filterTab, setFilterTab] = useState<'all' | 'favorites' | 'offline'>('all');
  const [showAllReciters, setShowAllReciters] = useState(true);

  const trackCountByReciter = useMemo(() => {
    const map = new Map<string, number>();
    for (const track of NAAT_LIBRARY_TRACKS) {
      map.set(track.reciterId, (map.get(track.reciterId) ?? 0) + 1);
    }
    return map;
  }, []);

  const filteredReciters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PAKISTANI_NAAT_RECITERS;
    return PAKISTANI_NAAT_RECITERS.filter((r) => {
      const hasMatchingTrack = NAAT_LIBRARY_TRACKS.some(
        (t) =>
          t.reciterId === r.id &&
          `${t.title} ${t.album} ${t.language}`.toLowerCase().includes(q),
      );
      return (
        `${r.name} ${r.honorificTitle} ${r.city} ${r.specialty}`
          .toLowerCase()
          .includes(q) || hasMatchingTrack
      );
    });
  }, [searchQuery]);

  const selectedReciter: NaatReciter | null = useMemo(
    () =>
      selectedReciterId === 'all'
        ? null
        : PAKISTANI_NAAT_RECITERS.find((r) => r.id === selectedReciterId) ?? null,
    [selectedReciterId],
  );

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NAAT_LIBRARY_TRACKS.filter((track) => {
      if (selectedReciterId !== 'all' && track.reciterId !== selectedReciterId) {
        return false;
      }
      if (filterTab === 'favorites' && !player.isFavorite(track.id)) {
        return false;
      }
      if (filterTab === 'offline' && !offlineAudio.isTrackSaved(track.id)) {
        return false;
      }
      if (!q) return true;
      const hay = `${track.title} ${track.reciterName} ${track.album} ${track.language} ${track.licenseName}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, selectedReciterId, filterTab, player, offlineAudio]);

  const activeTrack = player.currentTrack ?? filteredTracks[0] ?? NAAT_LIBRARY_TRACKS[0];
  const isPlayingActive =
    player.currentTrack !== null && player.playbackState === 'playing';
  const isLoadingActive =
    player.currentTrack !== null && player.playbackState === 'loading';
  const effectiveDuration =
    player.currentTrack && player.durationSec > 0
      ? player.durationSec
      : activeTrack.durationSec;
  const effectiveCurrent = player.currentTrack ? player.currentTimeSec : 0;

  return (
    <div className="space-y-6">
      {/* Header & Authorized Original Audio Notice */}
      <section
        aria-labelledby="naat-library-heading"
        className="rounded-2xl border border-line bg-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-gold">
              <Headphones className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                Pakistani Naat Audio Library · Authorized Original Voices
              </p>
              <h2
                id="naat-library-heading"
                className="mt-0.5 text-2xl font-bold tracking-tight text-ink"
              >
                Naat-e-Rasool ﷺ
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Stream original recordings from {PAKISTANI_NAAT_RECITERS.length} Pakistani Naat
                Khawans via verified Public Domain &amp; Creative Commons archives. Offline downloads
                are enabled strictly where the license permits.
              </p>
            </div>
          </div>

          <div className="text-xs font-semibold text-brand-ink tabular-nums whitespace-nowrap">
            {PAKISTANI_NAAT_RECITERS.length} Reciters · {NAAT_LIBRARY_TRACKS.length} Recordings
          </div>
        </div>

        {/* Sticky/Prominent Audio Player Panel */}
        <div className="mt-5 rounded-xl border border-gold/45 bg-inset p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-x-2 text-[11px] font-semibold text-gold">
                <span className="inline-flex items-center gap-1">
                  <Radio className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>
                    {player.currentTrack
                      ? isPlayingActive
                        ? 'Now Playing (Background Ready)'
                        : isLoadingActive
                          ? 'Loading Audio…'
                          : 'Paused'
                      : 'Ready to Play'}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-brand-ink">{activeTrack.licenseName}</span>
                {offlineAudio.isTrackSaved(activeTrack.id) && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-brand-ink">Saved Offline ✓</span>
                  </>
                )}
              </p>
              <h3 className="mt-1 text-lg font-bold text-ink truncate">
                {activeTrack.title}
              </h3>
              <p className="text-xs font-medium text-muted truncate">
                {activeTrack.reciterName} · {activeTrack.album}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => player.toggleFavorite(activeTrack.id)}
                aria-pressed={player.isFavorite(activeTrack.id)}
                aria-label={
                  player.isFavorite(activeTrack.id)
                    ? `Remove ${activeTrack.title} from favorites`
                    : `Add ${activeTrack.title} to favorites`
                }
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  player.isFavorite(activeTrack.id)
                    ? 'border-gold bg-card text-gold'
                    : 'border-line bg-card text-muted hover:text-ink'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${player.isFavorite(activeTrack.id) ? 'fill-current' : ''}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{player.isFavorite(activeTrack.id) ? 'Favorited' : 'Favorite'}</span>
              </button>

              <a
                href={activeTrack.sourceArchiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-ink"
              >
                <ExternalLink className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>Archive Source</span>
              </a>
            </div>
          </div>

          {/* Seek Bar */}
          <div className="mt-4">
            <input
              type="range"
              aria-label="Seek Naat playback position"
              min={0}
              max={Math.max(1, Math.floor(effectiveDuration))}
              value={Math.min(Math.floor(effectiveCurrent), Math.max(1, Math.floor(effectiveDuration)))}
              onChange={(e) => player.seekTo(Number(e.target.value))}
              disabled={!player.currentTrack}
              className="h-2 w-full accent-brand cursor-pointer disabled:opacity-50"
            />
            <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-muted tabular-nums">
              <span>{formatAudioTime(effectiveCurrent)}</span>
              <span>{formatAudioTime(effectiveDuration)}</span>
            </div>
          </div>

          {/* Primary Transport Controls: Previous, Play/Pause, Next, Repeat, Stop */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={player.playPrevious}
                aria-label="Previous Naat"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <SkipBack className="h-4 w-4 text-brand-ink" strokeWidth={2} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => void player.togglePlayPause(activeTrack)}
                disabled={isLoadingActive}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-5 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-60 cursor-pointer"
              >
                {isPlayingActive ? (
                  <>
                    <Pause className="h-4 w-4 text-gold" strokeWidth={2.2} aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 text-gold" strokeWidth={2.2} aria-hidden="true" />
                    <span>{isLoadingActive ? 'Loading…' : 'Play'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={player.playNext}
                aria-label="Next Naat"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
              >
                <span>Next</span>
                <SkipForward className="h-4 w-4 text-brand-ink" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={player.cycleRepeatMode}
                aria-pressed={player.repeatMode !== 'off'}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  player.repeatMode !== 'off'
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-card text-muted hover:text-ink'
                }`}
              >
                {player.repeatMode === 'one' ? (
                  <Repeat1 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Repeat
                    className={`h-4 w-4 ${player.repeatMode === 'all' ? 'text-gold' : ''}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {player.repeatMode === 'off'
                    ? 'Repeat: Off'
                    : player.repeatMode === 'all'
                      ? 'Repeat: All'
                      : 'Repeat: 1'}
                </span>
              </button>

              {player.currentTrack && (
                <button
                  type="button"
                  onClick={player.stopPlayback}
                  aria-label="Stop playback"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-2 text-xs font-semibold text-muted hover:border-danger hover:text-danger cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>Stop</span>
                </button>
              )}
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{activeTrack.licenseNote}</span>
          </p>

          {(player.errorMessage || offlineAudio.offlineError) && (
            <p role="status" className="mt-2 text-xs font-semibold text-danger">
              {player.errorMessage || offlineAudio.offlineError}
            </p>
          )}
        </div>
      </section>

      {/* Search Bar & Reciters Directory */}
      <section
        aria-labelledby="naat-reciters-heading"
        className="rounded-2xl border border-line bg-card p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <h3 id="naat-reciters-heading" className="text-base font-bold text-ink">
              Search Naats &amp; Pakistani Reciters
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowAllReciters((prev) => !prev)}
            className="min-h-[36px] rounded-lg border border-line bg-inset px-3 py-1 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
          >
            {showAllReciters ? 'Compact Reciter List' : `Show All ${PAKISTANI_NAAT_RECITERS.length} Reciters`}
          </button>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Naat title or Pakistani reciter name (e.g. Owais, Khursheed, Waheed Zafar)..."
              aria-label="Search Naat tracks and reciters"
              className="min-h-[44px] w-full rounded-xl border border-line bg-inset pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear Naat search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFilterTab('all')}
              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                filterTab === 'all'
                  ? 'border-brand bg-brand text-on-brand'
                  : 'border-line bg-inset text-muted hover:text-ink'
              }`}
            >
              All ({NAAT_LIBRARY_TRACKS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('favorites')}
              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                filterTab === 'favorites'
                  ? 'border-brand bg-brand text-on-brand'
                  : 'border-line bg-inset text-muted hover:text-ink'
              }`}
            >
              Favorites ({player.favoriteIds.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterTab('offline')}
              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                filterTab === 'offline'
                  ? 'border-brand bg-brand text-on-brand'
                  : 'border-line bg-inset text-muted hover:text-ink'
              }`}
            >
              Offline ({offlineAudio.savedIds.length})
            </button>
          </div>
        </div>

        {/* Searchable List of Pakistani Naat Reciters */}
        {showAllReciters && (
          <div className="mt-4">
            <p className="text-[11px] font-semibold text-muted">
              Pakistani Naat Khawans ({filteredReciters.length})
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              <button
                type="button"
                onClick={() => setSelectedReciterId('all')}
                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  selectedReciterId === 'all'
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink'
                }`}
              >
                <span>All Pakistani Reciters</span>
                <span className="tabular-nums opacity-85">{NAAT_LIBRARY_TRACKS.length}</span>
              </button>

              {filteredReciters.map((reciter) => {
                const isSelected = selectedReciterId === reciter.id;
                const count = trackCountByReciter.get(reciter.id) ?? 0;
                return (
                  <button
                    key={reciter.id}
                    type="button"
                    onClick={() => setSelectedReciterId(reciter.id)}
                    className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-brand bg-brand text-on-brand'
                        : 'border-line bg-inset text-ink hover:border-brand-ink'
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold">{reciter.name}</span>
                      <span
                        className={`block truncate text-[11px] ${
                          isSelected ? 'text-on-brand/80' : 'text-muted'
                        }`}
                      >
                        {reciter.city}
                      </span>
                    </span>
                    <span className="shrink-0 text-xs font-semibold tabular-nums opacity-85">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {selectedReciter && (
          <div className="mt-4 rounded-xl border border-line bg-inset p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-gold">{selectedReciter.honorificTitle}</p>
                <h4 className="text-base font-bold text-ink">{selectedReciter.name}</h4>
                <p className="text-xs text-muted">
                  {selectedReciter.city} · {selectedReciter.specialty}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReciterId('all')}
                className="min-h-[36px] rounded-lg border border-line bg-card px-3 py-1 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
              >
                Show All Reciters
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink">{selectedReciter.bio}</p>
          </div>
        )}
      </section>

      {/* Tracks List */}
      <section
        aria-labelledby="naat-tracks-heading"
        className="rounded-2xl border border-line bg-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4 sm:px-6">
          <h3 id="naat-tracks-heading" className="text-base font-bold text-ink">
            Authorized Naat Recordings
          </h3>
          <span className="text-xs font-medium text-muted tabular-nums">
            {filteredTracks.length} {filteredTracks.length === 1 ? 'Track' : 'Tracks'}
          </span>
        </div>

        {!isOnline && (
          <div className="mx-5 mt-4 flex items-center gap-2 rounded-xl border border-gold/45 bg-inset px-3.5 py-2.5 text-xs text-muted sm:mx-6">
            <WifiOff className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>
              You are offline. Licensed tracks saved offline remain playable; stream-only tracks require internet.
            </span>
          </div>
        )}

        {filteredTracks.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted">
            {filterTab === 'favorites'
              ? 'No favorite Naats yet. Tap the heart button on any Naat to save it here.'
              : filterTab === 'offline'
                ? 'No Naats saved offline yet. Tap "Save Offline" on any licensed Public Domain or CC track while online.'
                : `No Naats or reciters matched "${searchQuery}".`}
          </div>
        ) : (
          <div className="divide-y divide-line">
            {filteredTracks.map((track, idx) => {
              const isCurrent = player.currentTrack?.id === track.id;
              const isPlayingThis = isCurrent && player.playbackState === 'playing';
              const isLoadingThis = isCurrent && player.playbackState === 'loading';
              const fav = player.isFavorite(track.id);
              const savedOffline = offlineAudio.isTrackSaved(track.id);
              const isBusyOffline = offlineAudio.busyTrackId === track.id;

              return (
                <div
                  key={track.id}
                  className={`flex flex-col gap-3 px-5 py-4 transition-colors sm:px-6 ${
                    isCurrent ? 'bg-tint' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (isCurrent) {
                          void player.togglePlayPause(track);
                        } else {
                          void player.playTrack(track, filteredTracks);
                        }
                      }}
                      className="flex min-h-[48px] flex-1 items-start gap-3 text-left cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isCurrent
                            ? 'border-brand bg-brand text-gold'
                            : 'border-line bg-inset text-brand-ink'
                        }`}
                      >
                        {isPlayingThis ? (
                          <Pause className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="text-xs font-bold text-gold tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm font-bold text-ink">{track.title}</span>
                          {isLoadingThis && (
                            <span className="text-xs font-semibold text-brand-ink">· Loading…</span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-brand-ink">
                          {track.reciterName}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-muted tabular-nums">
                          <span>{track.album}</span>
                          <span aria-hidden="true">·</span>
                          <span>{track.language}</span>
                          <span aria-hidden="true">·</span>
                          <span>{track.durationLabel}</span>
                          <span aria-hidden="true">·</span>
                          <a
                            href={track.licenseUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="font-semibold text-brand-ink underline-offset-2 hover:underline"
                          >
                            {track.licenseName}
                          </a>
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => player.toggleFavorite(track.id)}
                      aria-pressed={fav}
                      aria-label={fav ? `Unfavorite ${track.title}` : `Favorite ${track.title}`}
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                        fav
                          ? 'border-gold bg-inset text-gold'
                          : 'border-line bg-card text-muted hover:border-brand-ink hover:text-brand-ink'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${fav ? 'fill-current' : ''}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* License-Permitted Offline Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pl-[52px]">
                    {track.offlineDownloadPermitted ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {!savedOffline ? (
                          <button
                            type="button"
                            onClick={() => void offlineAudio.saveTrackOffline(track)}
                            disabled={!isOnline || isBusyOffline}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-ink disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Download className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                            <span>{isBusyOffline ? 'Saving…' : 'Save Offline'}</span>
                          </button>
                        ) : (
                          <>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-ink">
                              <CheckCircle2 className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                              <span>Saved Offline</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => void offlineAudio.removeOfflineTrack(track)}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-line bg-inset px-2.5 py-1 text-xs font-semibold text-danger hover:border-danger cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => void offlineAudio.downloadTrackFile(track)}
                          disabled={(!isOnline && !savedOffline) || isBusyOffline}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink hover:border-brand-ink disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <Download className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                          <span>Download MP3</span>
                        </button>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                        <Lock className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                        <span>Stream Only · License does not permit offline download</span>
                      </div>
                    )}

                    <a
                      href={track.sourceArchiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted hover:text-brand-ink"
                    >
                      <span>{track.publisher}</span>
                      <ExternalLink className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
