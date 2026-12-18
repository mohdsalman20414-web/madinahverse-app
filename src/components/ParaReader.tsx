import React, { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { QURAN_PARA_INDEX, type QuranParaMeta } from '../data/paraIndex';
import { getGlobalAyahNumber } from '../data/reciters';
import { findSurahMetaByNumber } from '../data/surahIndex';
import { type AudioTrackItem, useQuranAudio } from '../hooks/useQuranAudio';
import type { QuranLastRead } from '../hooks/useQuranReader';
import { useParaContent } from '../hooks/useSurahContent';
import { AyahRow } from './AyahRow';
import { QuranAudioBar } from './QuranAudioBar';

interface ParaReaderProps {
  para: QuranParaMeta;
  lastRead: QuranLastRead | null;
  showTransliteration: boolean;
  showTranslation: boolean;
  arabicScale: 'md' | 'lg';
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  onBackToList: () => void;
  onSelectPara: (paraNumber: number) => void;
  onMarkLastRead: (surahNumber: number, ayahNumber: number) => void;
  onToggleBookmark: (surahNumber: number, ayahNumber: number) => void;
  onToggleTransliteration: () => void;
  onToggleTranslation: () => void;
  onToggleArabicScale: () => void;
}

export const ParaReader: React.FC<ParaReaderProps> = ({
  para,
  lastRead,
  showTransliteration,
  showTranslation,
  arabicScale,
  isBookmarked,
  onBackToList,
  onSelectPara,
  onMarkLastRead,
  onToggleBookmark,
  onToggleTransliteration,
  onToggleTranslation,
  onToggleArabicScale,
}) => {
  const { sections, loading, error, retry } = useParaContent(para);

  const tracks: AudioTrackItem[] = useMemo(() => {
    const list: AudioTrackItem[] = [];
    for (const section of sections) {
      for (const ayah of section.ayahs) {
        list.push({
          surahNumber: section.surah.number,
          surahName: section.surah.name,
          ayahNumber: ayah.number,
          globalAyahNumber: getGlobalAyahNumber(section.surah.number, ayah.number),
        });
      }
    }
    return list;
  }, [sections]);

  const audio = useQuranAudio(tracks);

  const prevPara = para.number > 1 ? QURAN_PARA_INDEX[para.number - 2] : null;
  const nextPara = para.number < 30 ? QURAN_PARA_INDEX[para.number] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [para.number]);

  useEffect(() => {
    if (!audio.isPlaying || !audio.activeTrack) return;
    const el = document.getElementById(
      `ayah-${audio.activeTrack.surahNumber}-${audio.activeTrack.ayahNumber}`,
    );
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [audio.isPlaying, audio.activeTrack]);

  const arabicTextSize =
    arabicScale === 'lg'
      ? 'text-[30px] sm:text-[34px] leading-[2.2]'
      : 'text-[25px] sm:text-[28px] leading-[2.1]';

  const startSurahName = findSurahMetaByNumber(para.startSurah)?.name ?? `Surah ${para.startSurah}`;
  const endSurahName = findSurahMetaByNumber(para.endSurah)?.name ?? `Surah ${para.endSurah}`;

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
              <span>All 30 Paras</span>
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
                Para {para.number} · {para.name}
              </h2>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted tabular-nums">
                <span>
                  {startSurahName} {para.startSurah}:{para.startAyah}
                </span>
                <span aria-hidden="true" className="text-gold">
                  →
                </span>
                <span>
                  {endSurahName} {para.endSurah}:{para.endAyah}
                </span>
                {tracks.length > 0 && (
                  <>
                    <span aria-hidden="true" className="text-gold">
                      ·
                    </span>
                    <span>{tracks.length} Ayahs</span>
                  </>
                )}
              </p>
            </div>

            <span lang="ar" dir="rtl" className="font-arabic text-3xl text-brand-ink">
              {para.arabicName}
            </span>
          </div>
        </div>

        {/* Tilawat Audio Bar */}
        <QuranAudioBar
          title={`Para ${para.number}`}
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

        {/* Para Sections & Verses */}
        {loading && (
          <div className="px-6 py-12 text-center text-sm font-medium text-muted">
            Loading Para {para.number} ({para.name})…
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
          <div>
            {sections.map((section) => {
              const startsAtBeginning = section.ayahs[0]?.number === 1;
              const showBismillah =
                startsAtBeginning && section.surah.number !== 1 && section.surah.number !== 9;

              return (
                <div key={section.surah.number}>
                  <div className="border-t border-b border-line bg-inset px-5 py-4 sm:px-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold tracking-tight text-brand-ink tabular-nums">
                          Surah {section.surah.number}. {section.surah.name}
                        </h3>
                        <p className="text-xs font-medium text-muted">
                          {section.surah.englishTitle} · {section.surah.revelationType}
                        </p>
                      </div>
                      <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
                        {section.surah.arabicName}
                      </span>
                    </div>

                    {showBismillah && (
                      <p
                        lang="ar"
                        dir="rtl"
                        className="mt-3 text-center font-arabic text-2xl leading-relaxed text-brand-ink"
                      >
                        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                      </p>
                    )}
                  </div>

                  <div className="divide-y divide-line">
                    {section.ayahs.map((ayah) => {
                      const isActiveTrack =
                        audio.activeTrack?.surahNumber === section.surah.number &&
                        audio.activeTrack?.ayahNumber === ayah.number;

                      return (
                        <AyahRow
                          key={`${section.surah.number}-${ayah.number}`}
                          surahNumber={section.surah.number}
                          ayah={ayah}
                          arabicTextSize={arabicTextSize}
                          showTransliteration={showTransliteration}
                          showTranslation={showTranslation}
                          isBookmarked={isBookmarked(section.surah.number, ayah.number)}
                          isLastRead={
                            lastRead?.surahNumber === section.surah.number &&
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
                </div>
              );
            })}
          </div>
        )}

        {/* Previous / Next Para Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-line p-5 sm:px-6">
          {prevPara ? (
            <button
              type="button"
              onClick={() => onSelectPara(prevPara.number)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 rtl:rotate-180" strokeWidth={2} />
              <span className="truncate">Para {prevPara.number}</span>
            </button>
          ) : (
            <div />
          )}

          {nextPara && (
            <button
              type="button"
              onClick={() => onSelectPara(nextPara.number)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
            >
              <span className="truncate">Para {nextPara.number}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-gold rtl:rotate-180" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
