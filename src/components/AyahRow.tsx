import React from 'react';
import { BookMarked, Bookmark, Loader2, Pause, Play } from 'lucide-react';
import { type QuranAyah, toArabicIndicDigits } from '../data/surahIndex';

interface AyahRowProps {
  surahNumber: number;
  ayah: QuranAyah;
  arabicTextSize: string;
  showTransliteration: boolean;
  showTranslation: boolean;
  isBookmarked: boolean;
  isLastRead: boolean;
  isPlayingVerse: boolean;
  isBufferingVerse: boolean;
  onToggleVersePlay: (surahNumber: number, ayahNumber: number) => void;
  onMarkLastRead: (surahNumber: number, ayahNumber: number) => void;
  onToggleBookmark: (surahNumber: number, ayahNumber: number) => void;
}

export const AyahRow: React.FC<AyahRowProps> = ({
  surahNumber,
  ayah,
  arabicTextSize,
  showTransliteration,
  showTranslation,
  isBookmarked,
  isLastRead,
  isPlayingVerse,
  isBufferingVerse,
  onToggleVersePlay,
  onMarkLastRead,
  onToggleBookmark,
}) => {
  const rowHighlight = isPlayingVerse
    ? 'bg-gold/10'
    : isLastRead
      ? 'bg-tint'
      : '';

  return (
    <article
      id={`ayah-${surahNumber}-${ayah.number}`}
      className={`px-5 py-6 sm:px-6 transition-colors ${rowHighlight}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-brand-ink tabular-nums">
          <span>Ayah {ayah.number}</span>
          {isPlayingVerse && (
            <span className="font-semibold text-gold">· Reciting</span>
          )}
          {!isPlayingVerse && isLastRead && (
            <span className="font-semibold text-gold">· Last Read</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleVersePlay(surahNumber, ayah.number)}
            aria-label={
              isPlayingVerse
                ? `Pause Ayah ${ayah.number}`
                : `Listen to Ayah ${ayah.number}`
            }
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isPlayingVerse
                ? 'border-gold bg-brand text-on-brand'
                : 'border-line bg-inset text-brand-ink hover:border-brand-ink'
            }`}
          >
            {isBufferingVerse ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-gold" strokeWidth={2} />
            ) : isPlayingVerse ? (
              <Pause className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} />
            ) : (
              <Play className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} />
            )}
            <span>{isPlayingVerse ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => onMarkLastRead(surahNumber, ayah.number)}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              isLastRead
                ? 'border-brand bg-brand text-on-brand'
                : 'border-line bg-inset text-muted hover:border-brand-ink hover:text-brand-ink'
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>{isLastRead ? 'Saved' : 'Mark Read'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(surahNumber, ayah.number)}
            aria-label={
              isBookmarked
                ? `Remove bookmark for Ayah ${ayah.number}`
                : `Bookmark Ayah ${ayah.number}`
            }
            aria-pressed={isBookmarked}
            className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isBookmarked
                ? 'border-gold bg-gold/15 text-brand-ink'
                : 'border-line bg-inset text-muted hover:border-gold hover:text-brand-ink'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              strokeWidth={2}
              fill={isBookmarked ? 'currentColor' : 'none'}
            />
          </button>
        </div>
      </div>

      <p
        lang="ar"
        dir="rtl"
        className={`mt-4 text-right font-arabic text-ink ${arabicTextSize}`}
      >
        {ayah.arabic}{' '}
        <span className="text-brand-ink" aria-label={`Verse ${ayah.number}`}>
          ﴿{toArabicIndicDigits(ayah.number)}﴾
        </span>
      </p>

      {showTransliteration && ayah.transliteration && (
        <p className="mt-3 text-sm italic leading-relaxed text-muted">
          {ayah.transliteration}
        </p>
      )}

      {showTranslation && ayah.translation && (
        <p className="mt-2 text-[15px] leading-relaxed text-ink">
          {ayah.translation}
        </p>
      )}
    </article>
  );
};
