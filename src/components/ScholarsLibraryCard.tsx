import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  ListOrdered,
  Quote,
  Search,
  ShieldCheck,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SCHOLARS_DATA, type ScholarBook } from '../data/scholarsData';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface ScholarsLibraryCardProps {
  selectedScholarId: 'aala-hazrat' | 'tajush-shariah';
  selectedBookId: string | null;
  onSelectScholar: (id: 'aala-hazrat' | 'tajush-shariah') => void;
  onOpenBook: (bookId: string) => void;
  onBackToLibrary: () => void;
  bookmarkedBookIds: string[];
  isBookBookmarked: (bookId: string) => boolean;
  onToggleBookBookmark: (bookId: string) => void;
  offlinePdfs: {
    savedIds: string[];
    busyBookId: string | null;
    pdfError: string | null;
    clearPdfError: () => void;
    isPdfSaved: (bookId: string) => boolean;
    savePdfOffline: (bookId: string, pdfUrl: string) => Promise<boolean>;
    removeOfflinePdf: (bookId: string, pdfUrl: string) => Promise<void>;
    openPdfBlobUrl: (bookId: string, pdfUrl: string) => Promise<string | null>;
  };
}

export const ScholarsLibraryCard: React.FC<ScholarsLibraryCardProps> = ({
  selectedScholarId,
  selectedBookId,
  onSelectScholar,
  onOpenBook,
  onBackToLibrary,
  bookmarkedBookIds,
  isBookBookmarked,
  onToggleBookBookmark,
  offlinePdfs,
}) => {
  const { t } = useLanguage();
  const isOnline = useOnlineStatus();
  const [bookSearchQuery, setBookSearchQuery] = useState('');
  const [bookFilter, setBookFilter] = useState<'all' | 'saved' | 'offline'>('all');
  const [chapterSearchQuery, setChapterSearchQuery] = useState('');
  const [selectedChapterId, setSelectedChapterId] = useState<string | 'all'>('all');
  const [viewerModal, setViewerModal] = useState<{ title: string; blobUrl: string } | null>(null);

  useEffect(() => {
    return () => {
      if (viewerModal?.blobUrl) {
        URL.revokeObjectURL(viewerModal.blobUrl);
      }
    };
  }, [viewerModal]);

  const closeViewerModal = () => {
    if (viewerModal?.blobUrl) {
      URL.revokeObjectURL(viewerModal.blobUrl);
    }
    setViewerModal(null);
  };

  const handleOpenBookPdf = async (book: ScholarBook) => {
    const pdfUrl = `/pdfs/${book.id}.pdf`;
    const blobUrl = await offlinePdfs.openPdfBlobUrl(book.id, pdfUrl);
    if (blobUrl) {
      setViewerModal({ title: book.title, blobUrl });
    }
  };

  const scholar = useMemo(
    () => SCHOLARS_DATA.find((s) => s.id === selectedScholarId) ?? SCHOLARS_DATA[0],
    [selectedScholarId],
  );

  const activeBook: ScholarBook | null = useMemo(
    () => scholar.books.find((b) => b.id === selectedBookId) ?? null,
    [scholar, selectedBookId],
  );

  const savedCountForScholar = useMemo(
    () => scholar.books.filter((b) => bookmarkedBookIds.includes(b.id)).length,
    [scholar.books, bookmarkedBookIds],
  );

  const offlineCountForScholar = useMemo(
    () => scholar.books.filter((b) => offlinePdfs.isPdfSaved(b.id)).length,
    [scholar.books, offlinePdfs],
  );

  const filteredBooks = useMemo(() => {
    const query = bookSearchQuery.trim().toLowerCase();
    return scholar.books.filter((book) => {
      if (bookFilter === 'saved' && !isBookBookmarked(book.id)) {
        return false;
      }
      if (bookFilter === 'offline' && !offlinePdfs.isPdfSaved(book.id)) {
        return false;
      }
      if (!query) return true;
      const hay = [
        book.title,
        book.arabicOrUrduTitle,
        book.category,
        book.description,
        book.summary,
        ...book.chapters.map((c) => `${c.title} ${c.translation} ${c.note ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query);
    });
  }, [scholar.books, bookFilter, bookSearchQuery, isBookBookmarked, offlinePdfs]);

  const filteredChapters = useMemo(() => {
    if (!activeBook) return [];
    const query = chapterSearchQuery.trim().toLowerCase();
    return activeBook.chapters.filter((ch) => {
      if (selectedChapterId !== 'all' && ch.id !== selectedChapterId) {
        return false;
      }
      if (!query) return true;
      const hay = `${ch.chapterLabel} ${ch.title} ${ch.arabicOrUrdu} ${ch.transliteration ?? ''} ${ch.translation} ${ch.note ?? ''}`.toLowerCase();
      return hay.includes(query);
    });
  }, [activeBook, chapterSearchQuery, selectedChapterId]);

  const selectedChapterIndex = useMemo(() => {
    if (!activeBook || selectedChapterId === 'all') return -1;
    return activeBook.chapters.findIndex((c) => c.id === selectedChapterId);
  }, [activeBook, selectedChapterId]);

  const switchScholar = (id: 'aala-hazrat' | 'tajush-shariah') => {
    setBookSearchQuery('');
    setBookFilter('all');
    setChapterSearchQuery('');
    setSelectedChapterId('all');
    onSelectScholar(id);
  };

  const openBook = (bookId: string) => {
    setChapterSearchQuery('');
    setSelectedChapterId('all');
    onOpenBook(bookId);
  };

  return (
    <>
      {activeBook && (
        <section
          aria-labelledby="book-reader-heading"
          className="rounded-2xl border border-line bg-card"
        >
          <div className="border-b border-line p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onBackToLibrary}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                <span>Back to {scholar.shortName}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleBookBookmark(activeBook.id)}
                aria-pressed={isBookBookmarked(activeBook.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isBookBookmarked(activeBook.id)
                    ? 'border-gold bg-inset text-brand-ink'
                    : 'border-line bg-card text-muted hover:border-brand-ink hover:text-ink'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isBookBookmarked(activeBook.id) ? 'fill-current text-gold' : ''}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{isBookBookmarked(activeBook.id) ? 'Bookmarked' : 'Bookmark Book'}</span>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold tracking-wide text-gold">
                  <span>{activeBook.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-muted">{activeBook.language}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-muted tabular-nums">{activeBook.yearOrPeriod}</span>
                </p>
                <h2
                  id="book-reader-heading"
                  className="mt-1 text-2xl font-bold tracking-tight text-ink"
                >
                  {activeBook.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-muted">{scholar.name}</p>
                <p className="mt-1 text-xs font-medium text-brand-ink">{activeBook.editionInfo}</p>
              </div>

              <span lang="ur" dir="rtl" className="font-arabic text-2xl text-brand-ink">
                {activeBook.arabicOrUrduTitle}
              </span>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            <div>
              <h3 className="text-xs font-bold tracking-wide text-brand-ink">
                Book Overview &amp; Summary
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {activeBook.description}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{activeBook.summary}</p>
            </div>

            {/* Source & Free Authorization Notice */}
            <div className="rounded-xl border border-line bg-inset p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                    <h3 className="text-xs font-bold text-brand-ink">
                      Source &amp; Free Study Authorization
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {activeBook.sourceAuthorization}
                  </p>
                </div>

                <a
                  href={activeBook.externalFreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>{activeBook.externalSourceLabel}</span>
                </a>
              </div>
            </div>

            {/* Authorized Offline PDF Controls */}
            <div className="rounded-xl border border-line bg-inset p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                  <h3 className="text-xs font-bold text-brand-ink">{t.pdfSectionTitle}</h3>
                </div>
                {offlinePdfs.isPdfSaved(activeBook.id) && (
                  <span className="text-xs font-bold text-brand-ink">
                    {t.pdfSavedOffline} ✓
                  </span>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleOpenBookPdf(activeBook)}
                  disabled={
                    offlinePdfs.busyBookId === activeBook.id ||
                    (!isOnline && !offlinePdfs.isPdfSaved(activeBook.id))
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                >
                  <FileText className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>
                    {offlinePdfs.isPdfSaved(activeBook.id) ? t.pdfOpenOffline : t.pdfOpenOnline}
                  </span>
                </button>

                {!offlinePdfs.isPdfSaved(activeBook.id) ? (
                  <button
                    type="button"
                    onClick={() =>
                      void offlinePdfs.savePdfOffline(activeBook.id, `/pdfs/${activeBook.id}.pdf`)
                    }
                    disabled={!isOnline || offlinePdfs.busyBookId === activeBook.id}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Download className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {offlinePdfs.busyBookId === activeBook.id
                        ? t.pdfSaving
                        : t.pdfSaveOffline}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      void offlinePdfs.removeOfflinePdf(activeBook.id, `/pdfs/${activeBook.id}.pdf`)
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-danger transition-colors hover:border-danger cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>{t.pdfRemoveOffline}</span>
                  </button>
                )}
              </div>

              {!isOnline && !offlinePdfs.isPdfSaved(activeBook.id) && (
                <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-muted">
                  <WifiOff className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>{t.pdfOfflineUnavailable}</span>
                </p>
              )}

              {offlinePdfs.pdfError && (
                <p role="status" className="mt-2 text-xs font-semibold text-danger">
                  {offlinePdfs.pdfError}
                </p>
              )}
            </div>

            {/* Chapter Filter, Table of Contents & Search Inside Reader */}
            <div className="border-t border-line pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ListOrdered className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                  <h3 className="text-xs font-bold tracking-wide text-brand-ink">
                    Table of Contents &amp; Complete Sections ({activeBook.chapters.length})
                  </h3>
                </div>

                {selectedChapterId !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedChapterId('all')}
                    className="min-h-[36px] rounded-lg border border-line bg-inset px-3 py-1 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
                  >
                    View All {activeBook.chapters.length} Sections
                  </button>
                )}
              </div>

              <div className="mt-3 relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={chapterSearchQuery}
                  onChange={(e) => setChapterSearchQuery(e.target.value)}
                  placeholder="Search inside chapters, transliterations, or translations..."
                  aria-label="Search inside book chapters"
                  className="min-h-[44px] w-full rounded-xl border border-line bg-inset pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                />
                {chapterSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setChapterSearchQuery('')}
                    aria-label="Clear chapter search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" strokeWidth={2} />
                  </button>
                )}
              </div>

              {/* Structured Section Selector / TOC */}
              <div
                aria-label="Book sections navigation"
                className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => setSelectedChapterId('all')}
                  className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-colors sm:col-span-2 cursor-pointer ${
                    selectedChapterId === 'all'
                      ? 'border-brand bg-brand text-on-brand'
                      : 'border-line bg-inset text-ink hover:border-brand-ink'
                  }`}
                >
                  <span>Read Full Text · All {activeBook.chapters.length} Sections Continuously</span>
                  <span className="tabular-nums opacity-85">Complete Study</span>
                </button>

                {activeBook.chapters.map((ch, idx) => {
                  const isActive = selectedChapterId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`flex min-h-[48px] items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'border-brand bg-brand text-on-brand'
                          : 'border-line bg-inset text-ink hover:border-brand-ink'
                      }`}
                    >
                      <span
                        className={`mt-0.5 shrink-0 text-xs font-bold tabular-nums ${
                          isActive ? 'text-gold' : 'text-gold'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[11px] font-semibold ${
                            isActive ? 'text-on-brand/85' : 'text-muted'
                          }`}
                        >
                          {ch.chapterLabel}
                        </span>
                        <span className="block text-xs font-bold leading-snug">{ch.title}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {filteredChapters.length === 0 ? (
                <div className="mt-4 rounded-xl border border-line bg-inset p-5 text-center text-sm text-muted">
                  No chapters matched &ldquo;{chapterSearchQuery}&rdquo;.
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {filteredChapters.map((chapter) => (
                    <article
                      key={chapter.id}
                      className="rounded-xl border border-line bg-inset p-5"
                    >
                      <p className="text-xs font-semibold text-gold">
                        {chapter.chapterLabel}
                      </p>
                      <h4 className="mt-1 text-base font-bold text-ink">{chapter.title}</h4>

                      <p
                        dir="rtl"
                        className="mt-4 whitespace-pre-line text-right font-arabic text-[22px] leading-[2.05] text-brand-ink"
                      >
                        {chapter.arabicOrUrdu}
                      </p>

                      {chapter.transliteration && (
                        <p className="mt-3 whitespace-pre-line border-t border-line pt-3 text-xs font-medium italic leading-relaxed text-muted">
                          {chapter.transliteration}
                        </p>
                      )}

                      <p className="mt-3 whitespace-pre-line border-t border-line pt-3 text-sm leading-relaxed text-ink">
                        {chapter.translation}
                      </p>

                      {chapter.note && (
                        <p className="mt-3 rounded-lg border border-line bg-card p-3 text-xs leading-relaxed text-muted">
                          <span className="font-semibold text-brand-ink">Scholarly Reflection: </span>
                          {chapter.note}
                        </p>
                      )}
                    </article>
                  ))}

                  {selectedChapterId !== 'all' && selectedChapterIndex >= 0 && !chapterSearchQuery && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                      <button
                        type="button"
                        disabled={selectedChapterIndex === 0}
                        onClick={() => {
                          const prev = activeBook.chapters[selectedChapterIndex - 1];
                          if (prev) setSelectedChapterId(prev.id);
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                        <span>Previous Section</span>
                      </button>

                      <span className="text-xs font-semibold text-muted tabular-nums">
                        Section {selectedChapterIndex + 1} of {activeBook.chapters.length}
                      </span>

                      <button
                        type="button"
                        disabled={selectedChapterIndex === activeBook.chapters.length - 1}
                        onClick={() => {
                          const next = activeBook.chapters[selectedChapterIndex + 1];
                          if (next) setSelectedChapterId(next.id);
                        }}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand hover:bg-brand-deep disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <span>Next Section</span>
                        <ChevronRight className="h-4 w-4 text-gold rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <div className={activeBook ? 'hidden' : 'space-y-6'}>
      {/* Header & Scholar Tabs */}
      <section
        aria-labelledby="scholars-heading"
        className="rounded-2xl border border-line bg-card p-5 sm:p-6"
      >
        <p className="text-xs font-semibold tracking-wide text-gold">
          Buzurgan-e-Deen &amp; Kitaabein
        </p>
        <h2
          id="scholars-heading"
          className="mt-1 text-2xl font-bold tracking-tight text-ink"
        >
          Aala Hazrat &amp; Tajush Shariah Library
        </h2>
        <p className="mt-1 text-sm text-muted">
          Explore biographies, teachings, and readable chapters from the classic works of Imam
          Ahmad Raza Khan and Mufti Akhtar Raza Khan Azhari.
        </p>

        {/* Two Clean Scholar Tabs */}
        <div
          role="tablist"
          aria-label="Select scholar library"
          className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-line bg-inset p-1.5 sm:grid-cols-2"
        >
          {SCHOLARS_DATA.map((item) => {
            const isSelected = selectedScholarId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => switchScholar(item.id)}
                className={`min-h-[44px] rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {item.id === 'aala-hazrat'
                  ? 'Aala Hazrat (Imam Ahmad Raza Khan)'
                  : 'Tajush Shariah (Mufti Akhtar Raza Khan)'}
              </button>
            );
          })}
        </div>

        {/* Biographical Profile (Zikr) */}
        <div className="mt-6 border-t border-line pt-5">
          <p lang="ar" dir="rtl" className="text-right font-arabic text-xl text-brand-ink">
            {scholar.arabicHonorific}
          </p>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-ink">{scholar.name}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted tabular-nums">
            <span className="font-semibold text-brand-ink">{scholar.title}</span>
            <span aria-hidden="true" className="text-gold">
              ·
            </span>
            <span>{scholar.lifespan}</span>
            <span aria-hidden="true" className="text-gold">
              ·
            </span>
            <span>{scholar.birthplace}</span>
          </p>

          <p className="mt-3 text-sm leading-relaxed text-ink">{scholar.biography}</p>
        </div>

        {/* Scholarly Contributions / Global Services */}
        <div className="mt-6 border-t border-line pt-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-brand-ink">
            <CheckCircle2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>{scholar.contributionsTitle}</span>
          </div>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink">
            {scholar.contributions.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Notable Quotes & Teachings */}
        <div className="mt-6 border-t border-line pt-5">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-brand-ink">
            <Quote className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>Notable Quotes &amp; Teachings</span>
          </div>

          <ul className="mt-3 divide-y divide-line border-t border-line">
            {scholar.quotes.map((quote) => (
              <li key={quote} className="py-3 text-sm italic leading-relaxed text-muted">
                &ldquo;{quote}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Structured Library List with Search, Filter & Bookmarks */}
      <section
        aria-labelledby="scholar-books-heading"
        className="rounded-2xl border border-line bg-card"
      >
        <div className="border-b border-line p-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
              <h3 id="scholar-books-heading" className="text-base font-bold text-ink">
                Kitaabein · {scholar.shortName}
              </h3>
            </div>
            <span className="text-xs font-medium text-muted tabular-nums">
              {filteredBooks.length} of {scholar.books.length} Works
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                type="search"
                value={bookSearchQuery}
                onChange={(e) => setBookSearchQuery(e.target.value)}
                placeholder={`Search ${scholar.shortName}'s books, topics, or chapters...`}
                aria-label="Search books in library"
                className="min-h-[44px] w-full rounded-xl border border-line bg-inset pl-9 pr-9 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
              />
              {bookSearchQuery && (
                <button
                  type="button"
                  onClick={() => setBookSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setBookFilter('all')}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  bookFilter === 'all'
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                All Books
              </button>
              <button
                type="button"
                onClick={() => setBookFilter('saved')}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                  bookFilter === 'saved'
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                Bookmarked ({savedCountForScholar})
              </button>
              <button
                type="button"
                onClick={() => setBookFilter('offline')}
                className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                  bookFilter === 'offline'
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                Offline PDFs ({offlineCountForScholar})
              </button>
            </div>
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted">
            {bookFilter === 'saved'
              ? 'No bookmarked books yet for this scholar. Tap the bookmark icon on any book to save it.'
              : `No books found matching "${bookSearchQuery}".`}
          </div>
        ) : (
          <div className="divide-y divide-line">
            {filteredBooks.map((book, index) => {
              const saved = isBookBookmarked(book.id);
              return (
                <div
                  key={book.id}
                  className="flex items-center justify-between gap-2 px-4 py-3 sm:px-6"
                >
                  <button
                    type="button"
                    onClick={() => openBook(book.id)}
                    className="flex min-h-[76px] flex-1 items-center justify-between gap-4 rounded-xl px-2 py-2 text-left transition-colors hover:bg-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink cursor-pointer"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-xs font-bold text-gold tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-sm font-bold text-ink">{book.title}</span>
                        <span aria-hidden="true" className="text-xs text-gold">
                          ·
                        </span>
                        <span className="text-xs font-semibold text-brand-ink">
                          {book.category}
                        </span>
                        <span aria-hidden="true" className="text-xs text-gold">
                          ·
                        </span>
                        <span className="text-xs text-muted tabular-nums">
                          {book.chapters.length} Chapters
                        </span>
                        {offlinePdfs.isPdfSaved(book.id) && (
                          <>
                            <span aria-hidden="true" className="text-xs text-gold">
                              ·
                            </span>
                            <span className="text-xs font-semibold text-brand-ink">
                              {t.pdfSavedOffline}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                        {book.description}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-brand-ink">
                        {book.editionInfo} · Free Open Study Archive
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        dir="rtl"
                        className="hidden font-arabic text-lg text-brand-ink sm:inline"
                      >
                        {book.arabicOrUrduTitle}
                      </span>
                      <ChevronRight
                        className="h-4 w-4 text-muted rtl:rotate-180"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookBookmark(book.id)}
                    aria-label={saved ? `Remove bookmark for ${book.title}` : `Bookmark ${book.title}`}
                    aria-pressed={saved}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                      saved
                        ? 'border-gold bg-inset text-gold'
                        : 'border-line bg-card text-muted hover:border-brand-ink hover:text-brand-ink'
                    }`}
                  >
                    <Bookmark
                      className={`h-4 w-4 ${saved ? 'fill-current' : ''}`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>

    {viewerModal && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={viewerModal.title}
        className="fixed inset-0 z-50 flex flex-col bg-canvas p-3 sm:p-6"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-card">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <h3 className="text-sm font-bold text-ink truncate">{viewerModal.title}</h3>
            <div className="flex items-center gap-2">
              <a
                href={viewerModal.blobUrl}
                download={`${viewerModal.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pdf`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-ink"
              >
                <Download className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={closeViewerModal}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-brand px-3.5 py-1.5 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
              >
                <X className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>{t.pdfModalClose}</span>
              </button>
            </div>
          </div>

          <iframe
            src={viewerModal.blobUrl}
            title={viewerModal.title}
            className="h-full w-full flex-1 bg-inset"
          />
        </div>
      </div>
    )}
    </>
  );
};
