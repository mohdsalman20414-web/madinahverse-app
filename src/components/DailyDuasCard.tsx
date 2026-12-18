import React, { useMemo, useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import {
  DAILY_DUAS,
  DUA_CATEGORIES,
  type DailyDua,
  type DuaCategory,
  formatDuaText,
} from '../data/dailyDuas';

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

export const DailyDuasCard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | DuaCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleDuas = useMemo(() => {
    if (selectedCategory === 'all') return DAILY_DUAS;
    return DAILY_DUAS.filter((dua) => dua.category === selectedCategory);
  }, [selectedCategory]);

  const markCopied = (id: string) => {
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((current) => (current === id ? null : current));
    }, 2000);
  };

  const handleCopy = async (dua: DailyDua) => {
    const ok = await copyTextSafe(formatDuaText(dua));
    if (ok) markCopied(dua.id);
  };

  const handleShare = async (dua: DailyDua) => {
    const formatted = formatDuaText(dua);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${dua.title} — Jannat Ka Safar`,
          text: formatted,
        });
        return;
      } catch {
        // Fall back to copy if share sheet was dismissed or unsupported
      }
    }
    const ok = await copyTextSafe(formatted);
    if (ok) markCopied(dua.id);
  };

  return (
    <section
      aria-labelledby="daily-duas-heading"
      className="rounded-2xl border border-line bg-card"
    >
      <div className="border-b border-line p-6">
        <p className="text-xs font-semibold tracking-wide text-gold">
          Masnoon Supplications
        </p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="daily-duas-heading"
            className="text-2xl font-bold tracking-tight text-ink"
          >
            Daily Duas
          </h2>
          <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
            الأَدْعِيَةُ اليَوْمِيَّة
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Dua categories">
          {DUA_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:border-brand-ink/50 hover:text-ink'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-line">
        {visibleDuas.map((dua) => {
          const isCopied = copiedId === dua.id;
          const categoryLabel =
            DUA_CATEGORIES.find((c) => c.id === dua.category)?.label ?? dua.category;

          return (
            <article key={dua.id} className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold tracking-tight text-ink">
                    {dua.title}
                  </h3>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs font-medium text-muted">
                    <span className="font-semibold text-brand-ink">{categoryLabel}</span>
                    <span aria-hidden="true" className="text-gold">
                      ·
                    </span>
                    <span>{dua.reference}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(dua)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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
                    onClick={() => handleShare(dua)}
                    aria-label={`Share ${dua.title}`}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-line bg-inset text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" strokeWidth={2} />
                  </button>
                </div>
              </div>

              <p
                lang="ar"
                dir="rtl"
                className="mt-4 text-right font-arabic text-[25px] leading-[2.1] text-ink sm:text-[27px]"
              >
                {dua.arabic}
              </p>

              <p className="mt-3 text-sm italic leading-relaxed text-muted">
                {dua.transliteration}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-ink">
                {dua.meaning}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};
