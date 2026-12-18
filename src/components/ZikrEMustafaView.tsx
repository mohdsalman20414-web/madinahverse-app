import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  Heart,
  Share2,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  ASMA_UN_NABI,
  DUROOD_FORMULAS,
  SEERAH_PHASES,
  SHAAN_MENTIONS,
  formatDuroodForShare,
} from '../data/zikrEMustafaData';
import type { ZikrSectionFilter } from '../types/navigation';
import { RubElHizbOrnament } from './GeometricEmblem';

interface ZikrEMustafaViewProps {
  activeFilter: ZikrSectionFilter;
  onSelectFilter: (filter: ZikrSectionFilter) => void;
  todayDuroodCount: number;
  totalDuroodCount: number;
  onSendDurood: () => void;
  onBackHome?: () => void;
}

const SECTION_TABS: Array<{ id: ZikrSectionFilter; label: string }> = [
  { id: 'all', label: 'All Sections' },
  { id: 'seerah', label: 'Seerah & Zindagi' },
  { id: 'shaan', label: 'Shaan-e-Mustafa ﷺ' },
  { id: 'durood', label: 'Durood Corner' },
  { id: 'asma', label: 'Asma-un-Nabi ﷺ' },
];

export const ZikrEMustafaView: React.FC<ZikrEMustafaViewProps> = ({
  activeFilter,
  onSelectFilter,
  todayDuroodCount,
  totalDuroodCount,
  onSendDurood,
  onBackHome,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [asmaFilterQuery, setAsmaFilterQuery] = useState('');

  const showSeerah = activeFilter === 'all' || activeFilter === 'seerah';
  const showShaan = activeFilter === 'all' || activeFilter === 'shaan';
  const showDurood = activeFilter === 'all' || activeFilter === 'durood';
  const showAsma = activeFilter === 'all' || activeFilter === 'asma';

  const handleCopyFormula = async (id: string, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        window.setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 2000);
      }
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleShareFormula = async (id: string, title: string, text: string) => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {
        // User canceled or share unsupported; fall back to copy
      }
    }
    await handleCopyFormula(id, text);
  };

  const filteredAsma = ASMA_UN_NABI.filter((item) => {
    const q = asmaFilterQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.transliteration.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.reflection.toLowerCase().includes(q)
    );
  });

  const canUseWebShare = typeof navigator !== 'undefined' && Boolean(navigator.share);
  const dailyGoal = 100;
  const progressRatio = Math.min(1, todayDuroodCount / dailyGoal);

  return (
    <div className="space-y-6">
      {/* Central Featured Header */}
      <section
        aria-labelledby="zikr-mustafa-heading"
        className="relative overflow-hidden rounded-2xl border border-gold/45 bg-brand p-6 text-on-brand sm:p-8"
      >
        <div
          className="pointer-events-none absolute -right-6 -top-6 opacity-60"
          aria-hidden="true"
        >
          <RubElHizbOrnament className="h-32 w-32 sm:h-36 sm:w-36" />
        </div>

        <div className="relative z-10">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="mb-4 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-gold/40 bg-brand-deep px-3.5 py-1.5 text-xs font-semibold text-on-brand transition-colors hover:border-gold cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-gold rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          )}

          <p className="text-xs font-semibold tracking-wide text-gold">
            Heart of Jannat Ka Safar · Seerah, Shaan &amp; Salawat
          </p>

          <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="zikr-mustafa-heading"
              className="text-2xl font-bold tracking-tight text-on-brand sm:text-3xl"
            >
              Zikr-e-Mustafa{' '}
              <span className="font-arabic font-normal text-gold" aria-label="Peace be upon him">
                ﷺ
              </span>
            </h2>

            <span lang="ar" dir="rtl" className="font-arabic text-xl text-gold sm:text-2xl">
              مُحَمَّدٌ رَّسُولُ اللَّهِ ﷺ
            </span>
          </div>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-on-brand/85">
            Remembrance, blessed biography, Quranic honor, Salawat, and noble names of Sayyiduna
            Muhammad Mustafa ﷺ — Mercy to All the Worlds.
          </p>

          {/* Compact Live Durood Bar */}
          <div className="mt-5 flex flex-col gap-3 rounded-xl border border-gold/35 bg-brand-deep p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5 tabular-nums">
              <div>
                <span className="block text-[11px] font-medium text-on-brand/75">
                  Today&apos;s Durood
                </span>
                <span className="text-xl font-bold text-on-brand">
                  {todayDuroodCount.toLocaleString()}
                </span>
              </div>
              <div className="h-7 w-px bg-gold/30" aria-hidden="true" />
              <div>
                <span className="block text-[11px] font-medium text-on-brand/75">
                  Total Sent
                </span>
                <span className="text-xl font-bold text-gold">
                  {totalDuroodCount.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onSendDurood}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-xs font-bold text-brand-deep transition-transform hover:bg-gold-hover active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Send Durood</span>
              <span className="font-arabic text-base leading-none" aria-hidden="true">
                ﷺ
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Section Filter Tabs */}
      <div
        role="tablist"
        aria-label="Zikr-e-Mustafa sections"
        className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-card p-1.5"
      >
        {SECTION_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectFilter(tab.id)}
              className={`min-h-[44px] grow rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-brand text-on-brand'
                  : 'text-muted hover:bg-inset hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 1. Seerah & Mubarak Zindagi */}
      {showSeerah && (
        <section
          aria-labelledby="seerah-heading"
          className="rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex items-center gap-2 border-b border-line pb-4">
            <BookOpen className="h-5 w-5 text-gold" strokeWidth={2} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-gold">Blessed Biography</p>
              <h3 id="seerah-heading" className="text-xl font-bold tracking-tight text-ink">
                Seerah &amp; Mubarak Zindagi ﷺ
              </h3>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {SEERAH_PHASES.map((phase) => (
              <article
                key={phase.id}
                className="rounded-xl border border-line bg-inset p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-gold tabular-nums">
                      <span>{phase.phaseNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-muted">{phase.period}</span>
                    </p>
                    <h4 className="mt-1 text-base font-bold text-ink">{phase.title}</h4>
                  </div>

                  <span
                    lang="ar"
                    dir="rtl"
                    className="font-arabic text-lg text-brand-ink sm:text-xl"
                  >
                    {phase.arabicTitle}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {phase.englishSummary}
                </p>

                <p className="mt-2.5 border-t border-line pt-2.5 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-brand-ink">Urdu / Hindi: </span>
                  {phase.urduHindiSummary}
                </p>

                <p className="mt-2 text-xs font-medium text-brand-ink">
                  <span className="font-bold text-gold">Key Lesson: </span>
                  {phase.keyLesson}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 2. Shaan-e-Mustafa ﷺ & Quranic/Hadith Mentions */}
      {showShaan && (
        <section
          aria-labelledby="shaan-heading"
          className="rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex items-center gap-2 border-b border-line pb-4">
            <Sparkles className="h-5 w-5 text-gold" strokeWidth={2} aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-gold">
                Quran &amp; Authentic Hadith
              </p>
              <h3 id="shaan-heading" className="text-xl font-bold tracking-tight text-ink">
                Shaan-e-Mustafa ﷺ &amp; Noble Character
              </h3>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {SHAAN_MENTIONS.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-line bg-inset p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-bold text-ink">{item.title}</h4>
                  <span className="text-xs font-semibold text-brand-ink">{item.reference}</span>
                </div>

                <p
                  lang="ar"
                  dir="rtl"
                  className="mt-3 text-right font-arabic text-[23px] leading-[2.05] text-brand-ink"
                >
                  {item.arabic}
                </p>

                <p className="mt-2.5 border-t border-line pt-2.5 text-xs font-medium italic leading-relaxed text-muted">
                  {item.transliteration}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-ink">{item.english}</p>

                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  <span className="font-semibold text-brand-ink">Urdu / Hindi: </span>
                  {item.urduHindi}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Durood & Salawat Corner */}
      {showDurood && (
        <section
          aria-labelledby="durood-corner-heading"
          className="rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-gold" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-gold">
                  Salawat &amp; Daily Wird
                </p>
                <h3
                  id="durood-corner-heading"
                  className="text-xl font-bold tracking-tight text-ink"
                >
                  Durood &amp; Salawat Corner
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onSendDurood}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-on-brand transition-transform hover:bg-brand-deep active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <span>Send Durood ({todayDuroodCount.toLocaleString()})</span>
              <span className="font-arabic text-base text-gold" aria-hidden="true">
                ﷺ
              </span>
            </button>
          </div>

          <div className="mt-4 rounded-xl border border-line bg-inset p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-muted tabular-nums">
              <span>Today&apos;s Salawat Goal ({dailyGoal})</span>
              <span className="text-brand-ink">
                {todayDuroodCount.toLocaleString()} / {dailyGoal}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-brand-ink transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {DUROOD_FORMULAS.map((formula) => {
              const isCopied = copiedId === formula.id;
              const shareText = formatDuroodForShare(formula);

              return (
                <article
                  key={formula.id}
                  className="rounded-xl border border-line bg-inset p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-gold">{formula.occasion}</p>
                      <h4 className="mt-0.5 text-base font-bold text-ink">
                        {formula.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyFormula(formula.id, shareText)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-brand-ink" strokeWidth={2.2} />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      {canUseWebShare && (
                        <button
                          type="button"
                          onClick={() =>
                            handleShareFormula(formula.id, formula.title, shareText)
                          }
                          aria-label={`Share ${formula.title}`}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand-ink cursor-pointer"
                        >
                          <Share2 className="h-3.5 w-3.5 text-muted" strokeWidth={2} />
                          <span>Share</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-4 text-right font-arabic text-[23px] leading-[2.05] text-brand-ink"
                  >
                    {formula.arabic}
                  </p>

                  <p className="mt-3 border-t border-line pt-3 text-xs font-medium italic leading-relaxed text-muted">
                    {formula.transliteration}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-ink">
                    {formula.englishMeaning}
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    <span className="font-semibold text-brand-ink">Urdu / Hindi: </span>
                    {formula.urduHindiMeaning}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Asma-un-Nabi ﷺ (Blessed Names & Attributes) */}
      {showAsma && (
        <section
          aria-labelledby="asma-heading"
          className="rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-gold" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-gold">
                  Blessed Names &amp; Attributes
                </p>
                <h3 id="asma-heading" className="text-xl font-bold tracking-tight text-ink">
                  Asma-un-Nabi ﷺ
                </h3>
              </div>
            </div>

            <input
              type="search"
              value={asmaFilterQuery}
              onChange={(e) => setAsmaFilterQuery(e.target.value)}
              placeholder="Filter blessed names..."
              aria-label="Filter Asma-un-Nabi"
              className="min-h-[40px] w-full rounded-xl border border-line bg-inset px-3 text-xs font-medium text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none sm:w-56"
            />
          </div>

          {filteredAsma.length === 0 ? (
            <p className="mt-4 text-center text-sm text-muted">
              No names matched &ldquo;{asmaFilterQuery}&rdquo;.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredAsma.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-line bg-inset p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-gold tabular-nums">
                        {String(item.number).padStart(2, '0')}
                      </span>
                      <h4 className="text-base font-bold text-ink">
                        {item.transliteration}
                      </h4>
                      <p className="text-xs font-semibold text-brand-ink">{item.meaning}</p>
                    </div>

                    <span lang="ar" dir="rtl" className="font-arabic text-2xl text-brand-ink">
                      {item.arabic}
                    </span>
                  </div>

                  <p className="mt-2.5 border-t border-line pt-2 text-xs leading-relaxed text-muted">
                    {item.reflection}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
