import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { getGlobalAyahNumber } from '../data/reciters';
import { QURAN_SURAH_INDEX, type QuranSurahMeta } from '../data/surahIndex';
import { type AudioTrackItem, useQuranAudio } from '../hooks/useQuranAudio';
import type { QuranLastRead } from '../hooks/useQuranReader';
import { useSurahContent } from '../hooks/useSurahContent';
import { AyahRow } from './AyahRow';
import { QuranAudioBar } from './QuranAudioBar';

interface SurahReaderProps {
  surah: QuranSurahMeta;
  focusAyah: number | null;
  lastRead: QuranLastRead | null;
  showTransliteration: boolean;
  showTranslation: boolean;
  arabicScale: 'md' | 'lg';
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  onBackToList: () => void;
  onSelectSurah: (surahNumber: number, ayahNumber?: number) => void;
  onMarkLastRead: (surahNumber: number, ayahNumber: number) => void;
  onToggleBookmark: (surahNumber: number, ayahNumber: number) => void;
  onToggleTransliteration: () => void;
  onToggleTranslation: () => void;
  onToggleArabicScale: () => void;
}

export const SurahReader: React.FC<SurahReaderProps> = ({
  surah,
  focusAyah,
  lastRead,
  showTransliteration,
  showTranslation,
  arabicScale,
  isBookmarked,
  onBackToList,
  onSelectSurah,
  onMarkLastRead,
  onToggleBookmark,
  onToggleTransliteration,
  onToggleTranslation,
  onToggleArabicScale,
}) => {
  const { content, loading, error, retry } = useSurahContent(surah.number);
  const [jumpValue, setJumpValue] = useState('');

  const tracks: AudioTrackItem[] = useMemo(() => {
    if (!content) return [];
    return content.ayahs.map((ayah) => ({
      surahNumber: surah.number,
      surahName: surah.name,
      ayahNumber: ayah.number,
      globalAyahNumber: getGlobalAyahNumber(surah.number, ayah.number),
    }));
  }, [content, surah.number, surah.name]);

  const audio = useQuranAudio(tracks);

  const currentIndex = QURAN_SURAH_INDEX.findIndex((item) => item.number === surah.number);
  const prevSurah = currentIndex > 0 ? QURAN_SURAH_INDEX[currentIndex - 1] : null;
  const nextSurah =
    currentIndex >= 0 && currentIndex < QURAN_SURAH_INDEX.length - 1
      ? QURAN_SURAH_INDEX[currentIndex + 1]
      : null;

  useEffect(() => {
    setJumpValue('');
  }, [surah.number]);

  useEffect(() => {
    if (!content) return;
    if (!focusAyah) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const el = document.getElementById(`ayah-${surah.number}-${focusAyah}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [surah.number, focusAyah, content]);

  // Follow active verse smoothly while reciting
  useEffect(() => {
    if (!audio.isPlaying || !audio.activeTrack) return;
    const el = document.getElementById(
      `ayah-${audio.activeTrack.surahNumber}-${audio.activeTrack.ayahNumber}`,
    );
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [audio.isPlaying, audio.activeTrack]);

  const handleJumpAyah = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number.parseInt(jumpValue, 10);
    if (Number.isNaN(num)) return;
    const clamped = Math.max(1, Math.min(surah.ayahCount, num));
    const el = document.getElementById(`ayah-${surah.number}-${clamped}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const arabicTextSize =
    arabicScale === 'lg'
      ? 'text-[30px] sm:text-[34px] leading-[2.2]'
      : 'text-[25px] sm:text-[28px] leading-[2.1]';

  const showBismillahBanner = surah.number !== 1 && surah.number !== 9;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="overflow-hidden rounded-2xl border border-line bg-card">
        {/* Reader Top Header */}
        <div className="border-b border-line p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                audio.stopAudio();
                onBackToList();
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
              <span>All 114 Surahs</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onToggleTransliteration}
                aria-pressed={showTransliteration}
                className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  showTransliteration
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                Transliteration
              </button>

              <button
                type="button"
                onClick={onToggleTranslation}
                aria-pressed={showTranslation}
                className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  showTranslation
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                Translation
              </button>

              <button
                type="button"
                onClick={onToggleArabicScale}
                className="min-h-[40px] rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
              >
                Arabic: {arabicScale === 'lg' ? 'Large' : 'Standard'}
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-ink tabular-nums">
                {surah.number}. {surah.name}
              </h2>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted tabular-nums">
                <span>{surah.englishTitle}</span>
                <span aria-hidden="true" className="text-gold">
                  ·
                </span>
                <span>{surah.ayahCount} Ayahs</span>
                <span aria-hidden="true" className="text-gold">
                  ·
                </span>
                <span>{surah.revelationType}</span>
              </p>
            </div>

            <div className="flex items-center gap-4">
              {surah.ayahCount > 15 && (
                <form onSubmit={handleJumpAyah} className="flex items-center gap-1.5">
                  <label htmlFor="jump-ayah-input" className="sr-only">
                    Jump to Ayah number
                  </label>
                  <input
                    id="jump-ayah-input"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={surah.ayahCount}
                    placeholder={`Ayah 1-${surah.ayahCount}`}
                    value={jumpValue}
                    onChange={(e) => setJumpValue(e.target.value)}
                    className="min-h-[40px] w-28 rounded-xl border border-line bg-inset px-3 text-xs font-semibold text-ink placeholder:text-muted tabular-nums focus:border-brand-ink focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-xl border border-line bg-inset px-3 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
                  >
                    Go
                  </button>
                </form>
              )}

              <span lang="ar" dir="rtl" className="font-arabic text-3xl text-brand-ink">
                {surah.arabicName}
              </span>
            </div>
          </div>
        </div>

        {/* Tilawat Audio Bar */}
        <QuranAudioBar
          title={surah.name}
          tracksCount={tracks.length}
          activeTrack={audio.activeTrack}
          activeIndex={audio.activeIndex}
          reciterId={audio.reciterId}
          isPlaying={audio.isPlaying}
          isBuffering={audio.isBuffering}
          isMuted={audio.isMuted}
          autoAdvance={audio.autoAdvance}
          verseProgress={audio.verseProgress}
          audioError={audio.audioError}
          onTogglePlayPause={audio.togglePlayPause}
          onStopAudio={audio.stopAudio}
          onToggleMute={audio.toggleMute}
          onPrevVerse={audio.prevVerse}
          onNextVerse={audio.nextVerse}
          onSelectReciter={audio.setReciterId}
          onToggleAutoAdvance={audio.toggleAutoAdvance}
        />

        {/* Bismillah Header */}
        {showBismillahBanner && (
          <div className="border-b border-line bg-inset px-4 py-5 text-center">
            <p
              lang="ar"
              dir="rtl"
              className="font-arabic text-2xl leading-relaxed text-brand-ink sm:text-[28px]"
            >
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            {showTranslation && (
              <p className="mt-1 text-xs font-medium text-muted">
                In the name of Allah, the Entirely Merciful, the Especially Merciful.
              </p>
            )}
          </div>
        )}

        {/* Verses Loading / Error / Content */}
        {loading && (
          <div className="px-6 py-12 text-center text-sm font-medium text-muted">
            Loading {surah.name}…
          </div>
        )}

        {!loading && error && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-ink">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 text-gold" strokeWidth={2} />
              <span>Retry</span>
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="divide-y divide-line">
            {content?.ayahs.map((ayah) => {
              const isActiveTrack =
                audio.activeTrack?.surahNumber === surah.number &&
                audio.activeTrack?.ayahNumber === ayah.number;

              return (
                <AyahRow
                  key={ayah.number}
                  surahNumber={surah.number}
                  ayah={ayah}
                  arabicTextSize={arabicTextSize}
                  showTransliteration={showTransliteration}
                  showTranslation={showTranslation}
                  isBookmarked={isBookmarked(surah.number, ayah.number)}
                  isLastRead={
                    lastRead?.surahNumber === surah.number &&
                    lastRead?.ayahNumber === ayah.number
                  }
                  isPlayingVerse={isActiveTrack && audio.isPlaying}
                  isBufferingVerse={isActiveTrack && audio.isBuffering}
                  onToggleVersePlay={audio.toggleVersePlay}
                  onMarkLastRead={onMarkLastRead}
                  onToggleBookmark={onToggleBookmark}
                />
              );
            })}
          </div>
        )}

        {/* Previous / Next Surah Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-line p-5 sm:px-6">
          {prevSurah ? (
            <button
              type="button"
              onClick={() => onSelectSurah(prevSurah.number)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 rtl:rotate-180" strokeWidth={2} />
              <span className="truncate">
                {prevSurah.number}. {prevSurah.name}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextSurah && (
            <button
              type="button"
              onClick={() => onSelectSurah(nextSurah.number)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
            >
              <span className="truncate">
                {nextSurah.number}. {nextSurah.name}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-gold rtl:rotate-180" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
