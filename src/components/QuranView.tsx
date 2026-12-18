import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Bookmark,
  ChevronRight,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { QURAN_PARA_INDEX, QUICK_PARA_NUMBERS } from '../data/paraIndex';
import {
  QUICK_SURAH_NUMBERS,
  QURAN_SURAH_INDEX,
  findSurahMetaByNumber,
} from '../data/surahIndex';
import type { QuranBookmark, QuranLastRead } from '../hooks/useQuranReader';
import { ParaReader } from './ParaReader';
import { SurahReader } from './SurahReader';

interface QuranViewProps {
  selectedSurahNumber: number | null;
  selectedParaNumber: number | null;
  focusAyah: number | null;
  lastRead: QuranLastRead | null;
  bookmarks: QuranBookmark[];
  showTransliteration: boolean;
  showTranslation: boolean;
  arabicScale: 'md' | 'lg';
  isBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  onOpenSurah: (surahNumber: number, ayahNumber?: number) => void;
  onOpenPara: (paraNumber: number) => void;
  onBackToList: () => void;
  onMarkLastRead: (surahNumber: number, ayahNumber: number) => void;
  onToggleBookmark: (surahNumber: number, ayahNumber: number) => void;
  onToggleTransliteration: () => void;
  onToggleTranslation: () => void;
  onToggleArabicScale: () => void;
}

type BrowseMode = 'surahs' | 'paras';
type RevelationFilter = 'all' | 'Makki' | 'Madani';

function normalizeSearch(text: string): string {
  return text.toLowerCase().replace(/[-'‘’\s]/g, '');
}

export const QuranView: React.FC<QuranViewProps> = ({
  selectedSurahNumber,
  selectedParaNumber,
  focusAyah,
  lastRead,
  bookmarks,
  showTransliteration,
  showTranslation,
  arabicScale,
  isBookmarked,
  onOpenSurah,
  onOpenPara,
  onBackToList,
  onMarkLastRead,
  onToggleBookmark,
  onToggleTransliteration,
  onToggleTranslation,
  onToggleArabicScale,
}) => {
  const [browseMode, setBrowseMode] = useState<BrowseMode>('surahs');
  const [query, setQuery] = useState('');
  const [revelationFilter, setRevelationFilter] = useState<RevelationFilter>('all');

  const activeSurah = useMemo(
    () => (selectedSurahNumber !== null ? findSurahMetaByNumber(selectedSurahNumber) : undefined),
    [selectedSurahNumber],
  );

  const activePara = useMemo(
    () =>
      selectedParaNumber !== null
        ? QURAN_PARA_INDEX.find((p) => p.number === selectedParaNumber)
        : undefined,
    [selectedParaNumber],
  );

  const filteredSurahs = useMemo(() => {
    const rawTrimmed = query.trim();
    const normalizedQuery = normalizeSearch(rawTrimmed);

    return QURAN_SURAH_INDEX.filter((surah) => {
      if (revelationFilter !== 'all' && surah.revelationType !== revelationFilter) {
        return false;
      }
      if (!normalizedQuery) return true;

      const numMatch = String(surah.number) === rawTrimmed;
      const nameMatch = normalizeSearch(surah.name).includes(normalizedQuery);
      const englishMatch = normalizeSearch(surah.englishTitle).includes(normalizedQuery);
      const arabicMatch = surah.arabicName.includes(rawTrimmed);
      return numMatch || nameMatch || englishMatch || arabicMatch;
    });
  }, [query, revelationFilter]);

  const filteredParas = useMemo(() => {
    const rawTrimmed = query.trim();
    const normalizedQuery = normalizeSearch(rawTrimmed);
    if (!normalizedQuery) return QURAN_PARA_INDEX;

    return QURAN_PARA_INDEX.filter((para) => {
      const startSurahName = findSurahMetaByNumber(para.startSurah)?.name ?? '';
      const numMatch =
        String(para.number) === rawTrimmed ||
        `para${para.number}` === normalizedQuery ||
        `juz${para.number}` === normalizedQuery;
      const nameMatch = normalizeSearch(para.name).includes(normalizedQuery);
      const surahMatch = normalizeSearch(startSurahName).includes(normalizedQuery);
      const arabicMatch = para.arabicName.includes(rawTrimmed);
      return numMatch || nameMatch || surahMatch || arabicMatch;
    });
  }, [query]);

  const openSurah = (surahNumber: number, ayahNumber?: number) => {
    onOpenSurah(surahNumber, ayahNumber);
    onMarkLastRead(surahNumber, ayahNumber ?? 1);
  };

  const openPara = (paraNumber: number) => {
    const para = QURAN_PARA_INDEX.find((p) => p.number === paraNumber);
    if (!para) return;
    onOpenPara(paraNumber);
    onMarkLastRead(para.startSurah, para.startAyah);
  };

  const isReaderOpen = Boolean(activeSurah || activePara);

  return (
    <>
      {activeSurah && (
        <SurahReader
          surah={activeSurah}
          focusAyah={focusAyah}
          lastRead={lastRead}
          showTransliteration={showTransliteration}
          showTranslation={showTranslation}
          arabicScale={arabicScale}
          isBookmarked={isBookmarked}
          onBackToList={onBackToList}
          onSelectSurah={openSurah}
          onMarkLastRead={onMarkLastRead}
          onToggleBookmark={onToggleBookmark}
          onToggleTransliteration={onToggleTransliteration}
          onToggleTranslation={onToggleTranslation}
          onToggleArabicScale={onToggleArabicScale}
        />
      )}

      {!activeSurah && activePara && (
        <ParaReader
          para={activePara}
          lastRead={lastRead}
          showTransliteration={showTransliteration}
          showTranslation={showTranslation}
          arabicScale={arabicScale}
          isBookmarked={isBookmarked}
          onBackToList={onBackToList}
          onSelectPara={openPara}
          onMarkLastRead={onMarkLastRead}
          onToggleBookmark={onToggleBookmark}
          onToggleTransliteration={onToggleTransliteration}
          onToggleTranslation={onToggleTranslation}
          onToggleArabicScale={onToggleArabicScale}
        />
      )}

      <div className={isReaderOpen ? 'hidden' : 'mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8'}>
        <div className="space-y-6">
        {/* Top Overview & Continue Reading */}
        <section className="rounded-2xl border border-line bg-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                Al-Quran Al-Kareem
              </p>
              <div className="mt-1 flex items-baseline gap-2.5 flex-wrap">
                <h2 className="text-2xl font-bold tracking-tight text-ink">
                  Read &amp; Listen
                </h2>
                <span aria-hidden="true" className="text-gold">
                  ·
                </span>
                <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
                  الْقُرْآنُ الْكَرِيمُ
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-muted">
                All 114 Surahs and 30 Paras with Uthmani Arabic, transliteration, English
                translation, and Tilawat audio.
              </p>
            </div>

            {lastRead && (
              <button
                type="button"
                onClick={() => openSurah(lastRead.surahNumber, lastRead.ayahNumber)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookMarked className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>
                  Resume {lastRead.surahName} · Ayah {lastRead.ayahNumber}
                </span>
              </button>
            )}
          </div>

          {/* Surahs / Paras Mode Switcher */}
          <div
            role="tablist"
            aria-label="Quran browse mode"
            className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl border border-line bg-inset p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={browseMode === 'surahs'}
              onClick={() => {
                setBrowseMode('surahs');
                setQuery('');
              }}
              className={`min-h-[42px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                browseMode === 'surahs'
                  ? 'bg-brand text-on-brand'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Surahs (114)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={browseMode === 'paras'}
              onClick={() => {
                setBrowseMode('paras');
                setQuery('');
              }}
              className={`min-h-[42px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                browseMode === 'paras'
                  ? 'bg-brand text-on-brand'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Paras (Juz 1–30)
            </button>
          </div>

          {/* Search Bar, Filter & Quick Select */}
          <div className="mt-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    browseMode === 'surahs'
                      ? 'Search 114 Surahs by name, number, or meaning…'
                      : 'Search 30 Paras by Juz number, name, or starting Surah…'
                  }
                  aria-label={browseMode === 'surahs' ? 'Search Surahs' : 'Search Paras'}
                  className="min-h-[46px] w-full rounded-xl border border-line bg-inset pl-10 pr-10 text-sm font-medium text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={2} />
                  </button>
                )}
              </div>

              {browseMode === 'surahs' && (
                <div
                  role="group"
                  aria-label="Filter by revelation type"
                  className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-inset p-1 sm:w-64"
                >
                  {(['all', 'Makki', 'Madani'] as RevelationFilter[]).map((filter) => {
                    const isActive = revelationFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setRevelationFilter(filter)}
                        aria-pressed={isActive}
                        className={`min-h-[36px] rounded-lg px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isActive
                            ? 'bg-brand text-on-brand'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        {filter === 'all' ? 'All' : filter}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {browseMode === 'surahs' ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted mr-1">Quick open:</span>
                {QUICK_SURAH_NUMBERS.map((num) => {
                  const surah = findSurahMetaByNumber(num);
                  if (!surah) return null;
                  return (
                    <button
                      key={surah.number}
                      type="button"
                      onClick={() => openSurah(surah.number)}
                      className="min-h-[38px] rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink hover:bg-card whitespace-nowrap cursor-pointer"
                    >
                      {surah.number}. {surah.name}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted mr-1">Quick open:</span>
                {QUICK_PARA_NUMBERS.map((paraNum) => {
                  const para = QURAN_PARA_INDEX.find((p) => p.number === paraNum);
                  if (!para) return null;
                  return (
                    <button
                      key={para.number}
                      type="button"
                      onClick={() => openPara(para.number)}
                      className="min-h-[38px] rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink hover:bg-card whitespace-nowrap cursor-pointer tabular-nums"
                    >
                      Para {para.number} · {para.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Saved Bookmarks */}
        {bookmarks.length > 0 && (
          <section
            aria-labelledby="bookmarks-heading"
            className="rounded-2xl border border-line bg-card p-6"
          >
            <div className="flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
              <h3 id="bookmarks-heading" className="text-sm font-bold text-ink">
                Saved Bookmarks
              </h3>
            </div>

            <div className="mt-3 divide-y divide-line border-t border-line">
              {bookmarks.map((bm) => (
                <div
                  key={`${bm.surahNumber}-${bm.ayahNumber}`}
                  className="flex min-h-[52px] items-center justify-between gap-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() => openSurah(bm.surahNumber, bm.ayahNumber)}
                    className="flex flex-1 items-center gap-2 text-left text-sm font-semibold text-brand-ink hover:underline cursor-pointer tabular-nums"
                  >
                    <span>
                      {bm.surahNumber}. {bm.surahName}
                    </span>
                    <span aria-hidden="true" className="text-gold">
                      ·
                    </span>
                    <span className="text-muted">Ayah {bm.ayahNumber}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(bm.surahNumber, bm.ayahNumber)}
                    aria-label={`Remove bookmark ${bm.surahName} Ayah ${bm.ayahNumber}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted hover:bg-inset hover:text-danger cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.9} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Directory List: Surahs or Paras */}
        {browseMode === 'surahs' ? (
          <section
            aria-labelledby="surah-directory-heading"
            className="rounded-2xl border border-line bg-card"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h3
                id="surah-directory-heading"
                className="text-sm font-bold tracking-tight text-ink"
              >
                Surah Index
              </h3>
              <span className="text-xs font-medium text-muted tabular-nums">
                {filteredSurahs.length} of 114 Surahs
              </span>
            </div>

            {filteredSurahs.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <p className="text-sm font-medium text-muted">
                  No Surahs match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setRevelationFilter('all');
                  }}
                  className="mt-3 min-h-[40px] rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
                >
                  Show all 114 Surahs
                </button>
              </div>
            ) : (
              <div className="divide-y divide-line">
                {filteredSurahs.map((surah) => (
                  <button
                    key={surah.number}
                    type="button"
                    onClick={() => openSurah(surah.number)}
                    className="flex min-h-[68px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-inset focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink sm:px-6 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-inset text-xs font-bold text-brand-ink tabular-nums">
                        {surah.number}
                      </span>

                      <div className="min-w-0">
                        <div className="text-sm font-bold text-ink truncate">
                          {surah.name}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted tabular-nums truncate">
                          <span>{surah.englishTitle}</span>
                          <span aria-hidden="true" className="text-gold">
                            ·
                          </span>
                          <span>{surah.ayahCount} Ayahs</span>
                          <span aria-hidden="true" className="text-gold">
                            ·
                          </span>
                          <span>{surah.revelationType}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
                        {surah.arabicName}
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-muted rtl:rotate-180"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section
            aria-labelledby="para-directory-heading"
            className="rounded-2xl border border-line bg-card"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h3
                id="para-directory-heading"
                className="text-sm font-bold tracking-tight text-ink"
              >
                Paras (Juz 1–30)
              </h3>
              <span className="text-xs font-medium text-muted tabular-nums">
                {filteredParas.length} of 30 Paras
              </span>
            </div>

            {filteredParas.length === 0 ? (
              <div className="px-6 py-10 text-center">
                <p className="text-sm font-medium text-muted">
                  No Paras match &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-3 min-h-[40px] rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
                >
                  Show all 30 Paras
                </button>
              </div>
            ) : (
              <div className="divide-y divide-line">
                {filteredParas.map((para) => {
                  const startSurahName =
                    findSurahMetaByNumber(para.startSurah)?.name ?? `Surah ${para.startSurah}`;
                  const endSurahName =
                    findSurahMetaByNumber(para.endSurah)?.name ?? `Surah ${para.endSurah}`;

                  return (
                    <button
                      key={para.number}
                      type="button"
                      onClick={() => openPara(para.number)}
                      className="flex min-h-[72px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-inset focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink sm:px-6 cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-inset text-xs font-bold text-brand-ink tabular-nums">
                          {para.number}
                        </span>

                        <div className="min-w-0">
                          <div className="text-sm font-bold text-ink truncate">
                            Para {para.number} · {para.name}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-muted tabular-nums">
                            <span>
                              Starts: {startSurahName} {para.startSurah}:{para.startAyah}
                            </span>
                            <span aria-hidden="true" className="text-gold">
                              ·
                            </span>
                            <span>
                              Ends: {endSurahName} {para.endSurah}:{para.endAyah}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
                          {para.arabicName}
                        </span>
                        <ChevronRight
                          className="h-4 w-4 text-muted rtl:rotate-180"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
    </>
  );
};
