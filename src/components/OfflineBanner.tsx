import React from 'react';
import { WifiOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto max-w-5xl px-4 pt-3 sm:px-6"
    >
      <div className="flex items-start gap-2.5 rounded-xl border border-gold/60 bg-brand-deep px-4 py-3 text-xs font-medium leading-relaxed text-on-brand">
        <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
        <span>{t.offlineBanner}</span>
      </div>
    </div>
  );
};
