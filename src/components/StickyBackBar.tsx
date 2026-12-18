import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface StickyBackBarProps {
  currentTitle: string;
  backTargetLabel: string;
  onBack: () => void;
}

export const StickyBackBar: React.FC<StickyBackBarProps> = ({
  currentTitle,
  backTargetLabel,
  onBack,
}) => {
  const { t } = useLanguage();

  return (
    <div
      role="region"
      aria-label="Back navigation"
      className="sticky top-0 z-30 border-b border-line bg-canvas"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-bold text-on-brand transition-colors duration-150 hover:bg-brand-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft
            className="h-4 w-4 shrink-0 text-gold rtl:rotate-180"
            strokeWidth={2.4}
            aria-hidden="true"
          />
          <span>{t.backLabel}</span>
        </button>

        <div className="min-w-0 text-end">
          <div className="truncate text-xs font-bold text-ink sm:text-sm">
            {currentTitle}
          </div>
          <div className="truncate text-[11px] font-medium text-muted">
            {t.toLabel} {backTargetLabel}
          </div>
        </div>
      </div>
    </div>
  );
};
