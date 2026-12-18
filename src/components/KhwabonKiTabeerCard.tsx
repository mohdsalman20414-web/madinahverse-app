import React, { useMemo, useState } from 'react';
import { BookOpen, Info, Search, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  KHWAAB_ENTRIES,
  TABEER_CATEGORIES,
  type TabeerCategoryId,
  type TabeerEntry,
} from '../data/khwabonKiTabeerData';

type AlphaScript = 'en' | 'ur' | 'hi';

function getFirstLetter(entry: TabeerEntry, script: AlphaScript): string {
  let raw = entry.titleEn;
  if (script === 'ur') raw = entry.titleUr;
  else if (script === 'hi') raw = entry.titleHi;

  const trimmed = raw.trim();
  if (!trimmed) return '#';
  const first = Array.from(trimmed)[0] ?? '#';
  return script === 'en' ? first.toUpperCase() : first;
}

export const KhwabonKiTabeerCard: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<TabeerCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [alphaScript, setAlphaScript] = useState<AlphaScript>(() => {
    if (language === 'ur') return 'ur';
    if (language === 'hi') return 'hi';
    return 'en';
  });
  const [selectedLetter, setSelectedLetter] = useState<string>('all');

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const item of KHWAAB_ENTRIES) {
      letters.add(getFirstLetter(item, alphaScript));
    }
    const locale = alphaScript === 'ur' ? 'ur' : alphaScript === 'hi' ? 'hi' : 'en';
    return Array.from(letters).sort((a, b) => a.localeCompare(b, locale));
  }, [alphaScript]);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const locale = alphaScript === 'ur' ? 'ur' : alphaScript === 'hi' ? 'hi' : 'en';

    return KHWAAB_ENTRIES.filter((entry) => {
      if (selectedCategory !== 'all' && entry.category !== selectedCategory) {
        return false;
      }
      if (selectedLetter !== 'all' && getFirstLetter(entry, alphaScript) !== selectedLetter) {
        return false;
      }
      if (!query) return true;
      const hay = [
        entry.titleEn,
        entry.titleUr,
        entry.titleRomanUr,
        entry.titleHi,
        entry.meaningSimple,
        entry.sourceBook,
        entry.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query);
    }).sort((a, b) => {
      if (alphaScript === 'ur') return a.titleUr.localeCompare(b.titleUr, locale);
      if (alphaScript === 'hi') return a.titleHi.localeCompare(b.titleHi, locale);
      return a.titleEn.localeCompare(b.titleEn, locale);
    });
  }, [selectedCategory, searchQuery, alphaScript, selectedLetter]);

  const handleScriptSwitch = (nextScript: AlphaScript) => {
    setAlphaScript(nextScript);
    setSelectedLetter('all');
  };

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <section
        aria-labelledby="tabeer-heading"
        className="rounded-2xl border border-line bg-card p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              {t.tabeerPageKicker}
            </p>
            <h2
              id="tabeer-heading"
              className="mt-1 text-2xl font-bold tracking-tight text-ink"
            >
              {t.tabeerPageTitle}
            </h2>
          </div>
          <span lang="ur" dir="rtl" className="font-arabic text-2xl text-brand-ink">
            خوابوں کی تعبیر
          </span>
        </div>

        {/* Clear Guidance Disclaimer */}
        <div
          role="note"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold/55 bg-inset p-4 text-xs leading-relaxed text-ink"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
          <div>
            <p className="font-bold text-brand-ink">{t.tabeerDisclaimerTitle}</p>
            <p className="mt-1 text-muted">{t.tabeerDisclaimerBody}</p>
          </div>
        </div>

        {/* Multilingual Search Input */}
        <div className="mt-5 relative">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            strokeWidth={2}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.tabeerSearchPlaceholder}
            aria-label={t.tabeerSearchPlaceholder}
            className="min-h-[46px] w-full rounded-xl border border-line bg-inset ps-10 pe-10 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute end-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Alphabetical Script & Letter Index (English, Urdu, Hindi) */}
        <div className="mt-4 rounded-xl border border-line bg-inset p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-brand-ink">
              Alphabetical Index · حروفِ تہجی · वर्णमाला
            </span>
            <div
              role="group"
              aria-label="Alphabetical index language"
              className="grid grid-cols-3 gap-1 rounded-lg border border-line bg-card p-1"
            >
              <button
                type="button"
                onClick={() => handleScriptSwitch('en')}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  alphaScript === 'en'
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleScriptSwitch('ur')}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  alphaScript === 'ur'
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                اردو
              </button>
              <button
                type="button"
                onClick={() => handleScriptSwitch('hi')}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                  alphaScript === 'hi'
                    ? 'bg-brand text-on-brand'
                    : 'text-muted hover:text-ink'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            dir={alphaScript === 'ur' ? 'rtl' : 'ltr'}
          >
            <button
              type="button"
              onClick={() => setSelectedLetter('all')}
              className={`min-h-[34px] rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                selectedLetter === 'all'
                  ? 'border-brand bg-brand text-on-brand'
                  : 'border-line bg-card text-muted hover:text-ink'
              }`}
            >
              {t.tabeerAllLetters}
            </button>
            {availableLetters.map((letter) => {
              const active = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setSelectedLetter(letter)}
                  className={`min-h-[34px] min-w-[34px] rounded-lg border px-2 text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-gold bg-brand text-on-brand'
                      : 'border-line bg-card text-ink hover:border-brand-ink'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Dream categories"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'border-brand bg-brand text-on-brand'
                : 'border-line bg-inset text-muted hover:text-ink'
            }`}
          >
            {t.tabeerAllCategories}
          </button>
          {TABEER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            let catLabel = cat.labelEn;
            if (language === 'ur' || language === 'ar') catLabel = cat.labelUr;
            else if (language === 'hi') catLabel = cat.labelHi;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-muted hover:text-ink'
                }`}
              >
                {catLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Results List */}
      <section aria-label="Dream symbols list" className="space-y-3">
        {filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-line bg-card p-8 text-center text-sm text-muted">
            {t.tabeerNoResults}
          </div>
        ) : (
          filteredEntries.map((entry) => {
            const categoryMeta = TABEER_CATEGORIES.find((c) => c.id === entry.category);
            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-line bg-card p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-gold">
                      <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>{categoryMeta?.labelEn ?? entry.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-muted">{entry.titleRomanUr}</span>
                    </p>
                    <h3 className="mt-1 text-lg font-bold tracking-tight text-ink">
                      {entry.titleEn}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-brand-ink">
                      {entry.titleHi}
                    </p>
                  </div>

                  <p lang="ur" dir="rtl" className="font-arabic text-xl text-brand-ink">
                    {entry.titleUr}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {entry.meaningSimple}
                </p>

                <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-xs text-muted">
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-brand-ink">{t.tabeerSourceLabel}</strong>{' '}
                    {entry.sourceBook}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
