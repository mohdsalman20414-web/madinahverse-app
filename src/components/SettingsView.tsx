import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  ChevronRight,
  Contrast,
  Crown,
  Globe,
  Info,
  LogOut,
  Moon,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { type AzanSourceId, findAzanSourceById } from '../data/azanSources';
import type { CustomThemeConfig, FontScale, ThemeMode } from '../hooks/useAppSettings';
import type { AzanPrayerAlerts } from '../hooks/useAzanAlerts';
import type { GreetingPlaybackKind } from '../hooks/useGreetingFarewellAudio';
import type { LocalAccountProfile } from '../hooks/useLocalAccount';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';
import { AccountSettingsCard } from './AccountSettingsCard';

interface SettingsViewProps {
  themeMode: ThemeMode;
  onSelectThemeMode: (mode: ThemeMode) => void;
  customTheme: CustomThemeConfig;
  onUpdateCustomTheme: (patch: Partial<CustomThemeConfig>) => void;
  accountProfile: LocalAccountProfile;
  onSignInAccount: (name: string, email?: string) => boolean;
  onContinueAsGuest: () => void;
  fontScale: FontScale;
  onSelectFontScale: (scale: FontScale) => void;
  azanSourceId: AzanSourceId;
  azanAlerts: AzanPrayerAlerts;
  prayerLocationLabel: string;
  onResetAzanPrefs: () => void;
  onOpenAzanSettings: () => void;
  greetingAudioEnabled: boolean;
  playingGreetingKind: GreetingPlaybackKind;
  onToggleGreetingAudio: (enabled: boolean) => void;
  onPlaySalamAudio: () => void;
  onPlayKhudaHafizAudio: () => void;
  onTriggerExitWithFarewell: () => void;
  onOpenPrivacy: () => void;
  localDataSummary: {
    duroodToday: number;
    duroodTotal: number;
    tasbeehCurrent: number;
    tasbeehLifetime: number;
    quranBookmarks: number;
    hadeesBookmarks: number;
    scholarBookmarks: number;
    offlinePdfCount: number;
    naatFavoritesCount: number;
    offlineNaatsCount: number;
    sunnahCompleted: number;
    sunnahTotal: number;
  };
  onClearAllLocalData: () => void;
}

const FONT_SCALE_OPTIONS: Array<{
  id: FontScale;
  label: string;
  helper: string;
}> = [
  { id: 'normal', label: 'Normal', helper: 'Standard comfortable reading' },
  { id: 'large', label: 'Large', helper: '+10% clearer reading text' },
  { id: 'xlarge', label: 'Extra Large', helper: '+18% high-legibility scale' },
];

const CUSTOM_ACCENT_SWATCHES = [
  { label: 'Emerald', hex: '#0f5132' },
  { label: 'Teal', hex: '#0d6e6e' },
  { label: 'Royal Blue', hex: '#143c8c' },
  { label: 'Deep Indigo', hex: '#3730a3' },
  { label: 'Plum', hex: '#5b216b' },
  { label: 'Bronze', hex: '#8f5c11' },
  { label: 'Burgundy', hex: '#881337' },
];

export const SettingsView: React.FC<SettingsViewProps> = ({
  themeMode,
  onSelectThemeMode,
  customTheme,
  onUpdateCustomTheme,
  accountProfile,
  onSignInAccount,
  onContinueAsGuest,
  fontScale,
  onSelectFontScale,
  azanSourceId,
  azanAlerts,
  prayerLocationLabel,
  onResetAzanPrefs,
  onOpenAzanSettings,
  greetingAudioEnabled,
  playingGreetingKind,
  onToggleGreetingAudio,
  onPlaySalamAudio,
  onPlayKhudaHafizAudio,
  onTriggerExitWithFarewell,
  onOpenPrivacy,
  localDataSummary,
  onClearAllLocalData,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(true);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const themeOptions: Array<{
    id: ThemeMode;
    label: string;
    badge?: string;
    helper: string;
    swatches: [string, string, string];
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
  }> = [
    {
      id: 'light',
      label: 'Light',
      badge: 'Default',
      helper: 'Ivory surfaces, deep emerald & gold highlights',
      swatches: ['#faf7f0', '#0f5132', '#c59b27'],
      icon: Sun,
    },
    {
      id: 'dark',
      label: 'Dark',
      helper: 'Rich dark emerald-slate for calm night reading',
      swatches: ['#0d1512', '#14211b', '#52c98e'],
      icon: Moon,
    },
    {
      id: 'black',
      label: 'Pure Black',
      badge: 'OLED',
      helper: 'True pitch-black canvas with crisp gold & emerald',
      swatches: ['#000000', '#0c0f0e', '#d4aa34'],
      icon: Contrast,
    },
    {
      id: 'white-gold',
      label: 'White & Gold',
      helper: 'Crisp pure white surfaces with warm antique gold',
      swatches: ['#ffffff', '#fdfaf0', '#8f6708'],
      icon: Award,
    },
    {
      id: 'royal-blue',
      label: 'Royal Blue',
      helper: 'Bright porcelain backdrop with deep sapphire & gold',
      swatches: ['#f2f5fb', '#143c8c', '#c59b27'],
      icon: Crown,
    },
    {
      id: 'custom',
      label: 'Custom Color',
      helper: 'Pick your own accent color & light or dark surface',
      swatches: [
        customTheme.baseSurface === 'dark' ? '#0d1117' : '#f7f8fa',
        customTheme.accentHex,
        '#c59b27',
      ],
      icon: Palette,
    },
  ];

  const activeAzan = findAzanSourceById(azanSourceId);
  const enabledAzanCount = Object.values(azanAlerts).filter(Boolean).length;
  const activeThemeOption = themeOptions.find((option) => option.id === themeMode) ?? themeOptions[0];
  const ActiveThemeIcon = activeThemeOption.icon;

  const handleResetAzan = () => {
    onResetAzanPrefs();
    setFeedbackMessage('Azan & audio preferences reset to defaults.');
  };

  const handleConfirmClearAll = () => {
    onClearAllLocalData();
    setConfirmClearOpen(false);
    setFeedbackMessage('All saved local data has been cleared on this device.');
  };

  const dataRows = [
    {
      label: 'Send Durood Counter',
      value: `${localDataSummary.duroodToday.toLocaleString()} today · ${localDataSummary.duroodTotal.toLocaleString()} total`,
    },
    {
      label: 'Digital Tasbeeh',
      value: `${localDataSummary.tasbeehCurrent.toLocaleString()} active · ${localDataSummary.tasbeehLifetime.toLocaleString()} lifetime`,
    },
    {
      label: 'Quran Bookmarks',
      value: `${localDataSummary.quranBookmarks.toLocaleString()} saved Ayahs`,
    },
    {
      label: 'Hadees & Scholar Bookmarks',
      value: `${localDataSummary.hadeesBookmarks.toLocaleString()} Hadees · ${localDataSummary.scholarBookmarks.toLocaleString()} Books`,
    },
    {
      label: 'Saved Offline PDFs',
      value: `${localDataSummary.offlinePdfCount.toLocaleString()} PDFs cached on device`,
    },
    {
      label: 'Naat-e-Rasool ﷺ Library',
      value: `${localDataSummary.naatFavoritesCount.toLocaleString()} favorites · ${localDataSummary.offlineNaatsCount.toLocaleString()} offline audio`,
    },
    {
      label: 'Daily Sunnah Checklist',
      value: `${localDataSummary.sunnahCompleted} / ${localDataSummary.sunnahTotal} completed today`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-line bg-card p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-wide text-gold">
          Device Preferences &amp; Controls
        </p>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-ink">
            {t.settingsHeading}
          </h2>
          <span lang="ar" dir="rtl" className="font-arabic text-xl text-brand-ink">
            الإِعْدَادَات
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          {t.settingsSubtitle}
        </p>

        {feedbackMessage && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-gold/50 bg-inset px-4 py-3 text-xs font-semibold text-brand-ink"
          >
            {feedbackMessage}
          </p>
        )}
      </section>

      {/* 1. Appearance / Theme */}
      <section
        aria-labelledby="appearance-theme-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <ActiveThemeIcon className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3 id="appearance-theme-heading" className="text-base font-bold text-ink">
              {t.appearanceTitle}
            </h3>
            <p className="text-xs text-muted">
              {t.appearanceSubtitle}
            </p>
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="Appearance theme mode"
          className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = themeMode === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  onSelectThemeMode(option.id);
                  setFeedbackMessage(`Appearance theme switched to ${option.label}.`);
                }}
                className={`flex min-h-[104px] flex-col justify-between rounded-xl border p-4 text-start transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                  isSelected
                    ? 'border-gold bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${isSelected ? 'text-gold' : 'text-brand-ink'}`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold">{option.label}</span>
                  </span>

                  <div className="flex items-center gap-1.5">
                    {option.badge && (
                      <span
                        className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          isSelected
                            ? 'bg-brand-deep text-gold'
                            : 'border border-line bg-card text-muted'
                        }`}
                      >
                        {option.badge}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </div>
                </div>

                <p
                  className={`mt-2 text-xs leading-snug ${
                    isSelected ? 'text-on-brand/85' : 'text-muted'
                  }`}
                >
                  {option.helper}
                </p>

                <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                  {option.swatches.map((hex, i) => (
                    <span
                      key={`${option.id}-${i}`}
                      className={`h-4 w-4 rounded-full border ${
                        isSelected ? 'border-on-brand/40' : 'border-line'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Custom Color Picker Controls */}
        <div className="mt-4 rounded-xl border border-line bg-inset p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-ink">{t.customAccentLabel}</p>
              <p className="text-[11px] text-muted tabular-nums">
                Active custom hex: {customTheme.accentHex.toUpperCase()}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-line bg-card px-2.5 py-1 text-xs font-semibold text-ink cursor-pointer">
                <input
                  type="color"
                  aria-label="Pick custom accent color"
                  value={customTheme.accentHex}
                  onChange={(e) => onUpdateCustomTheme({ accentHex: e.target.value })}
                  className="h-6 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <span>Pick Color</span>
              </label>

              <div className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-card p-1">
                <button
                  type="button"
                  onClick={() => onUpdateCustomTheme({ baseSurface: 'light' })}
                  className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    customTheme.baseSurface === 'light'
                      ? 'bg-brand text-on-brand'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.customBaseLight}
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateCustomTheme({ baseSurface: 'dark' })}
                  className={`min-h-[34px] rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    customTheme.baseSurface === 'dark'
                      ? 'bg-brand text-on-brand'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.customBaseDark}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CUSTOM_ACCENT_SWATCHES.map((swatch) => {
              const active =
                themeMode === 'custom' &&
                customTheme.accentHex.toLowerCase() === swatch.hex.toLowerCase();
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => {
                    onUpdateCustomTheme({ accentHex: swatch.hex });
                    setFeedbackMessage(`Custom color set to ${swatch.label}.`);
                  }}
                  aria-label={`Use ${swatch.label} custom accent`}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-gold bg-brand text-on-brand'
                      : 'border-line bg-card text-ink hover:border-brand-ink'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-line"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span>{swatch.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Language Selector (Multilingual + RTL Support) */}
      <section
        aria-labelledby="language-selector-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <Globe className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3 id="language-selector-heading" className="text-base font-bold text-ink">
              {t.languageTitle}
            </h3>
            <p className="text-xs text-muted">{t.languageSubtitle}</p>
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="Interface language"
          className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  setLanguage(lang.code);
                  setFeedbackMessage(`Interface language switched to ${lang.englishName}.`);
                }}
                className={`flex min-h-[62px] flex-col justify-between rounded-xl border px-3.5 py-2.5 text-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-gold bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-sm font-bold">{lang.nativeName}</span>
                  {lang.dir === 'rtl' && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                        isSelected
                          ? 'bg-brand-deep text-gold'
                          : 'border border-line bg-card text-muted'
                      }`}
                    >
                      {t.languageRtlBadge}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[11px] ${
                    isSelected ? 'text-on-brand/85' : 'text-muted'
                  }`}
                >
                  {lang.englishName}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Optional Account / Sign In & Guest Access */}
      <AccountSettingsCard
        profile={accountProfile}
        onSignIn={onSignInAccount}
        onContinueAsGuest={onContinueAsGuest}
        onFeedback={setFeedbackMessage}
      />

      {/* 4. Reading Font Scale */}
      <section
        aria-labelledby="font-scale-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <Type className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3 id="font-scale-heading" className="text-base font-bold text-ink">
              {t.fontSizeTitle}
            </h3>
            <p className="text-xs text-muted">
              Saved locally across Quran translations, Hadees, Duas, and Books.
            </p>
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="Reading font scale"
          className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
        >
          {FONT_SCALE_OPTIONS.map((option) => {
            const isSelected = fontScale === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => {
                  onSelectFontScale(option.id);
                  setFeedbackMessage(`Reading font size set to ${option.label}.`);
                }}
                className={`flex min-h-[64px] flex-col justify-center rounded-xl border px-4 py-3 text-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-brand bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink/50'
                }`}
              >
                <span className="text-sm font-bold">{option.label}</span>
                <span
                  className={`mt-0.5 text-xs ${
                    isSelected ? 'text-on-brand/85' : 'text-muted'
                  }`}
                >
                  {option.helper}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-line bg-inset p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">
            Live Preview
          </p>
          <p lang="ar" dir="rtl" className="mt-1.5 text-right font-arabic text-xl text-brand-ink">
            صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            Peace and blessings of Allah be upon Prophet Muhammad ﷺ.
          </p>
        </div>
      </section>

      {/* 5. Azan & Audio Preferences Summary */}
      <section
        aria-labelledby="azan-summary-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <Volume2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3 id="azan-summary-heading" className="text-base font-bold text-ink">
              Azan &amp; Audio Preferences
            </h3>
            <p className="text-xs text-muted">
              Strictly original human recitations and Muezzin recordings — zero AI voice.
            </p>
          </div>
        </div>

        <div className="mt-4 divide-y divide-line rounded-xl border border-line bg-inset">
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
            <span className="font-medium text-muted">Prayer Location</span>
            <span className="font-bold text-ink text-end">{prayerLocationLabel}</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
            <span className="font-medium text-muted">Selected Azan Recording</span>
            <span className="font-bold text-brand-ink text-end">{activeAzan.label}</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs tabular-nums">
            <span className="font-medium text-muted">Enabled Daily Prayer Alerts</span>
            <span className="font-bold text-ink">{enabledAzanCount} of 5 prayers</span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenAzanSettings}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep cursor-pointer"
          >
            <span>Open Prayer Times &amp; Azan</span>
            <ChevronRight
              className="h-4 w-4 text-gold rtl:rotate-180"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={handleResetAzan}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>Reset Azan Defaults</span>
          </button>
        </div>
      </section>

      {/* 5b. Salam & Khuda Hafiz Audio Toggle */}
      <section
        aria-labelledby="greeting-audio-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
              <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h3 id="greeting-audio-heading" className="text-base font-bold text-ink">
                Salam &amp; Khuda Hafiz Audio
              </h3>
              <p className="text-xs text-muted">
                Play real human Assalamu Alaikum audio on launch and Khuda Hafiz audio when closing
                or leaving — zero AI voice.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={greetingAudioEnabled}
            onClick={() => {
              const next = !greetingAudioEnabled;
              onToggleGreetingAudio(next);
              setFeedbackMessage(
                next
                  ? 'Salam & Khuda Hafiz audio enabled.'
                  : 'Salam & Khuda Hafiz audio turned off.',
              );
            }}
            className={`inline-flex min-h-[44px] min-w-[92px] items-center justify-center rounded-xl border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
              greetingAudioEnabled
                ? 'border-gold bg-brand text-on-brand'
                : 'border-line bg-inset text-muted hover:text-ink'
            }`}
          >
            {greetingAudioEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onPlaySalamAudio}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>
              {playingGreetingKind === 'salam' ? 'Playing Salam…' : 'Play Salam Audio'}
            </span>
          </button>

          <button
            type="button"
            onClick={onPlayKhudaHafizAudio}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>
              {playingGreetingKind === 'khuda-hafiz'
                ? 'Playing Khuda Hafiz…'
                : 'Play Khuda Hafiz Audio'}
            </span>
          </button>

          <button
            type="button"
            onClick={onTriggerExitWithFarewell}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
          >
            <LogOut className="h-4 w-4 text-gold rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span>Khuda Hafiz / Exit</span>
          </button>
        </div>
      </section>

      {/* 6. Saved Local Data Management */}
      <section
        aria-labelledby="local-data-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <h3 id="local-data-heading" className="text-base font-bold text-ink">
          Saved Local Data Summary
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          All counts, bookmarks, offline PDFs, and preferences below live only inside this
          device&apos;s browser storage.
        </p>

        <div className="mt-4 divide-y divide-line rounded-xl border border-line bg-inset">
          {dataRows.map((row) => (
            <div
              key={row.label}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs tabular-nums"
            >
              <span className="font-medium text-muted">{row.label}</span>
              <span className="font-bold text-ink">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-4">
          {!confirmClearOpen ? (
            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-danger/40 bg-inset px-4 py-2 text-xs font-semibold text-danger transition-colors hover:bg-danger-bg hover:text-white cursor-pointer"
            >
              <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              <span>Clear Saved Local Data</span>
            </button>
          ) : (
            <div
              role="alert"
              className="rounded-xl border border-danger/45 bg-inset p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-danger"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p>
                  <span className="font-bold text-danger">Confirm reset:</span> This will reset
                  your Durood count, Tasbeeh counts, Quran bookmarks, Hadees/Book bookmarks, saved
                  offline PDFs, Sunnah progress, Hijri adjustments, appearance theme, language, font
                  scale, and Azan settings on this device.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConfirmClearAll}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-danger-bg px-4 py-2 text-xs font-bold text-white hover:opacity-90 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Yes, Clear All Saved Data</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-ink hover:border-brand-ink cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Privacy & Conditions + About Jannat Ka Safar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="flex min-h-[120px] flex-col justify-between rounded-2xl border border-line bg-card p-6 text-start transition-colors hover:border-brand-ink cursor-pointer"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-gold">
              <ShieldCheck className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </span>
            <ChevronRight
              className="h-4 w-4 text-muted rtl:rotate-180"
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>
          <div className="mt-4">
            <h3 className="text-base font-bold text-ink">Privacy Policy &amp; Conditions</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Read how local storage, external audio streams, and reading terms work.
            </p>
          </div>
        </button>

        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
              <Sparkles className="h-5 w-5 text-gold" strokeWidth={2} aria-hidden="true" />
            </span>
            <button
              type="button"
              onClick={() => setAboutExpanded((prev) => !prev)}
              className="min-h-[36px] rounded-lg border border-line bg-inset px-2.5 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
            >
              {aboutExpanded ? 'Less' : 'Read More'}
            </button>
          </div>

          <h3 className="mt-4 text-base font-bold text-ink">About Jannat Ka Safar</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            A calm, ad-free Islamic companion centered on the remembrance of Prophet Muhammad ﷺ.
          </p>

          {aboutExpanded && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-line bg-inset p-3 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} aria-hidden="true" />
              <p>
                Includes Zikr-e-Mustafa ﷺ, Pakistani Naat-e-Rasool ﷺ Audio Library, all 114
                Surahs &amp; 30 Paras with real human Tilawat, Prayer Times &amp; Azan recordings,
                Qibla compass, Digital Tasbeeh, India &amp; Saudi Hijri Calendar, Khwabon Ki
                Tabeer, Hadees Mubarak, and the Aala Hazrat &amp; Tajush Shariah Library with
                offline PDFs.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
