import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  Search,
  Share2,
  X,
} from 'lucide-react';
import {
  HADEES_COLLECTION,
  HADEES_TOPICS,
  type HadeesEntry,
  formatHadeesForShare,
} from '../data/hadeesCollection';

interface HadeesSectionCardProps {
  selectedTopic: string;
  selectedHadeesId: string | null;
  onSelectTopic: (topic: string) => void;
  onOpenHadees: (id: string) => void;
  onBackToList: () => void;
  savedIds: string[];
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
}

async function copyTextSafe(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export const HadeesSectionCard: React.FC<HadeesSectionCardProps> = ({
  selectedTopic,
  selectedHadeesId,
  onSelectTopic,
  onOpenHadees,
  onBackToList,
  savedIds,
  isBookmarked,
  onToggleBookmark,
}) => {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeHadees = useMemo(
    () => HADEES_COLLECTION.find((entry) => entry.id === selectedHadeesId) ?? null,
    [selectedHadeesId],
  );

  const visibleHadees = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return HADEES_COLLECTION.filter((item) => {
      if (selectedTopic === 'Saved' && !savedIds.includes(item.id)) {
        return false;
      }
      if (
        selectedTopic !== 'All' &&
        selectedTopic !== 'Saved' &&
        item.topic !== selectedTopic
      ) {
        return false;
      }
      if (!trimmed) return true;

      return (
        item.title.toLowerCase().includes(trimmed) ||
        item.english.toLowerCase().includes(trimmed) ||
        item.urduRoman.toLowerCase().includes(trimmed) ||
        item.reference.toLowerCase().includes(trimmed) ||
        item.topic.toLowerCase().includes(trimmed) ||
        item.arabic.includes(query.trim())
      );
    });
  }, [selectedTopic, savedIds, query]);

  const markCopied = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  const handleCopy = async (entry: HadeesEntry) => {
    const ok = await copyTextSafe(formatHadeesForShare(entry));
    if (ok) markCopied(entry.id);
  };

  const handleShare = async (entry: HadeesEntry) => {
    const text = formatHadeesForShare(entry);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: entry.title, text });
        return;
      } catch {
        // Fall back to copy
      }
    }
    const ok = await copyTextSafe(text);
    if (ok) markCopied(entry.id);
  };

  return (
    <>
      {activeHadees && (
        <section
          aria-labelledby="hadees-detail-heading"
          className="rounded-2xl border border-line bg-card"
        >
          <div className="border-b border-line p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onBackToList}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                <span>All Hadees</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(activeHadees)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-inset px-3 py-1.5 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
                >
                  {copiedId === activeHadees.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(activeHadees)}
                  aria-label={`Share ${activeHadees.title}`}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-line bg-inset text-brand-ink hover:border-brand-ink cursor-pointer"
                >
                  <Share2 className="h-4 w-4" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeHadees.id)}
                  aria-pressed={isBookmarked(activeHadees.id)}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isBookmarked(activeHadees.id)
                      ? 'border-gold bg-gold/15 text-brand-ink'
                      : 'border-line bg-inset text-muted hover:border-gold'
                  }`}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isBookmarked(activeHadees.id) ? 'text-gold' : ''}`}
                    strokeWidth={2}
                    fill={isBookmarked(activeHadees.id) ? 'currentColor' : 'none'}
                  />
                  <span>{isBookmarked(activeHadees.id) ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-xs font-semibold text-gold">
              <span>{activeHadees.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="text-brand-ink">{activeHadees.reference}</span>
            </p>
            <h2
              id="hadees-detail-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-ink"
            >
              {activeHadees.title}
            </h2>
          </div>

          <div className="space-y-5 p-6">
            <div className="rounded-xl border border-line bg-inset p-5">
              <p
                lang="ar"
                dir="rtl"
                className="text-right font-arabic text-[26px] leading-[2.15] text-ink sm:text-[30px]"
              >
                {activeHadees.arabic}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold tracking-wide text-brand-ink">
                Urdu / Hindi Translation
              </h3>
              <p className="mt-1.5 text-base font-medium leading-relaxed text-brand-ink">
                {activeHadees.urduRoman}
              </p>
            </div>

            <div className="border-t border-line pt-4">
              <h3 className="text-xs font-bold tracking-wide text-brand-ink">
                English Translation
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeHadees.english}
              </p>
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby="hadees-section-heading"
        className={activeHadees ? 'hidden' : 'rounded-2xl border border-line bg-card'}
      >
        <div className="border-b border-line p-6">
          <p className="text-xs font-semibold tracking-wide text-gold">
            Prophetic Traditions
          </p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="hadees-section-heading"
              className="text-2xl font-bold tracking-tight text-ink"
            >
              Hadees Mubarak
            </h2>
            <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
              الأَحَادِيثُ النَّبَوِيَّة
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Authentic narrations organized by daily life topics with Arabic text, Hindi/Urdu-English
            translation, and source references.
          </p>

          {/* Search */}
          <div className="relative mt-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Hadees by keyword, topic, or book (Bukhari, Muslim)…"
              aria-label="Search Hadees"
              className="min-h-[44px] w-full rounded-xl border border-line bg-inset pl-10 pr-10 text-sm font-medium text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear Hadees search"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            )}
          </div>

          {/* Topic Filter Tabs */}
          <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Hadees topics">
            {HADEES_TOPICS.map((topic) => {
              const isActive = selectedTopic === topic;
              const label = topic === 'Saved' ? `Saved (${savedIds.length})` : topic;
              return (
                <button
                  key={topic}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectTopic(topic)}
                  className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                    isActive
                      ? 'border-brand bg-brand text-on-brand'
                      : 'border-line bg-inset text-muted hover:border-brand-ink/50 hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {visibleHadees.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-medium text-muted">
              {selectedTopic === 'Saved'
                ? 'No Hadees bookmarked yet. Tap the bookmark icon on any narration to save it here.'
                : `No Hadees match "${query}".`}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectTopic('All');
                setQuery('');
              }}
              className="mt-3 min-h-[40px] rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
            >
              Show all Hadees
            </button>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {visibleHadees.map((entry) => {
              const bookmarked = isBookmarked(entry.id);
              const isCopied = copiedId === entry.id;

              return (
                <article key={entry.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenHadees(entry.id)}
                      className="flex-1 text-left group cursor-pointer"
                    >
                      <h3 className="flex items-center gap-1.5 text-base font-bold tracking-tight text-ink group-hover:text-brand-ink">
                        <span>{entry.title}</span>
                        <ChevronRight className="h-4 w-4 text-muted rtl:rotate-180" strokeWidth={2} />
                      </h3>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted">
                        <span className="font-semibold text-brand-ink">{entry.topic}</span>
                        <span aria-hidden="true" className="text-gold">
                          ·
                        </span>
                        <span>{entry.reference}</span>
                      </p>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(entry)}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          isCopied
                            ? 'border-brand bg-brand text-on-brand'
                            : 'border-line bg-inset text-brand-ink hover:border-brand-ink'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleShare(entry)}
                        aria-label={`Share ${entry.title}`}
                        className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-line bg-inset text-brand-ink hover:border-brand-ink cursor-pointer"
                      >
                        <Share2 className="h-4 w-4" strokeWidth={2} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(entry.id)}
                        aria-label={
                          bookmarked ? `Remove bookmark for ${entry.title}` : `Bookmark ${entry.title}`
                        }
                        aria-pressed={bookmarked}
                        className={`inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          bookmarked
                            ? 'border-gold bg-gold/15 text-brand-ink'
                            : 'border-line bg-inset text-muted hover:border-gold hover:text-brand-ink'
                        }`}
                      >
                        <Bookmark
                          className={`h-4 w-4 ${bookmarked ? 'text-gold' : ''}`}
                          strokeWidth={2}
                          fill={bookmarked ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                  </div>

                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-4 text-right font-arabic text-[25px] leading-[2.1] text-ink sm:text-[27px]"
                  >
                    {entry.arabic}
                  </p>

                  <p className="mt-3 text-sm font-medium leading-relaxed text-brand-ink">
                    {entry.urduRoman}
                  </p>

                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {entry.english}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
};
