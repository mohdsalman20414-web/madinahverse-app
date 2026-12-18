import React from 'react';
import { Globe, Settings, WifiOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import type { WorldElevationState } from '../hooks/useWorldElevation';
import { type LanguageCode, SUPPORTED_LANGUAGES } from '../i18n/translations';
import { GeometricEmblem } from './GeometricEmblem';
import { PWAInstallButton } from './PWAInstallButton';
import { TopSalamLocationBar } from './TopSalamLocationBar';

interface TopHeaderProps {
  hijriDate: string;
  gregorianDate: string;
  greetingName?: string | null;
  isHome: boolean;
  elevation: WorldElevationState;
  isSettingsOpen: boolean;
  onOpenSettings: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  hijriDate,
  gregorianDate,
  greetingName,
  isHome,
  elevation,
  isSettingsOpen,
  onOpenSettings,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const isOnline = useOnlineStatus();

  return (
    <header className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <GeometricEmblem className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-sm font-bold tracking-tight text-brand-ink whitespace-nowrap">
                {t.appName}
              </span>
              <span aria-hidden="true" className="text-gold text-xs">
                ·
              </span>
              <span className="font-arabic text-base leading-none text-brand-ink" lang="ar" dir="rtl">
                السَّلَامُ عَلَيْكُمْ
              </span>
              {!isOnline && (
                <>
                  <span aria-hidden="true" className="text-gold text-xs">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-danger">
                    <WifiOff className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>{t.offlineLabel}</span>
                  </span>
                </>
              )}
            </div>
            <h1 className="mt-0.5 text-xl font-bold tracking-tight text-ink sm:text-2xl truncate">
              {greetingName ? `${t.greetingBase}, ${greetingName}` : t.greetingBase}
            </h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-muted tabular-nums">
              <span className="text-brand-ink font-semibold">{hijriDate}</span>
              <span aria-hidden="true" className="text-gold">
                ·
              </span>
              <span>{gregorianDate}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="relative inline-flex items-center">
            <Globe
              className="pointer-events-none absolute start-2.5 h-3.5 w-3.5 text-gold"
              strokeWidth={2}
              aria-hidden="true"
            />
            <select
              aria-label="Select interface language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="min-h-[44px] rounded-xl border border-line bg-card ps-8 pe-2.5 text-xs font-semibold text-brand-ink focus:border-brand-ink focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label={t.settingsLabel}
            aria-current={isSettingsOpen ? 'page' : undefined}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer ${
              isSettingsOpen
                ? 'border-gold bg-brand text-on-brand'
                : 'border-line bg-card text-brand-ink hover:border-brand-ink hover:bg-inset'
            }`}
          >
            <Settings
              className={`h-4 w-4 shrink-0 ${
                isSettingsOpen ? 'text-gold' : 'text-brand-ink'
              }`}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">{t.settingsLabel}</span>
          </button>

          <PWAInstallButton />
        </div>
        </div>

        {isHome && <TopSalamLocationBar elevation={elevation} isOnline={isOnline} />}
      </div>
    </header>
  );
};
