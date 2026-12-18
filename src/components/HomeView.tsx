import React from 'react';
import {
  BookOpen,
  ChevronRight,
  Compass,
  Headphones,
  HeartHandshake,
  Library,
  Moon,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { PrayerLocation } from '../hooks/usePrayerSettings';
import type { WorldElevationState } from '../hooks/useWorldElevation';
import type { TabId } from '../types/navigation';
import type { AsrMethod, PrayerOffsets } from '../utils/prayerTimes';
import { MereNabiHeroCard } from './MereNabiHeroCard';
import { NamazCountdownMeter } from './NamazCountdownMeter';
import { WorldElevationCard } from './WorldElevationCard';

interface TasbeehSummary {
  label: string;
  count: number;
  target: number | null;
}

interface SunnahSummary {
  completed: number;
  total: number;
}

interface HomeViewProps {
  todayCount: number;
  totalCount: number;
  tasbeehSummary: TasbeehSummary;
  quranLastReadLabel: string | null;
  sunnahSummary: SunnahSummary;
  scholarBookmarksCount: number;
  naatFavoritesCount: number;
  worldElevation: WorldElevationState;
  prayerLocation: PrayerLocation;
  prayerAsrMethod: AsrMethod;
  prayerOffsets: PrayerOffsets;
  onSendDurood: () => void;
  onResetToday: () => void;
  onNavigateTab: (tab: TabId) => void;
  onOpenPrayerTimes: () => void;
  onOpenScholarsLibrary: () => void;
  onOpenNaatLibrary: () => void;
  onOpenZikrEMustafa: () => void;
  onOpenTabeer: () => void;
}

interface JourneyShortcut {
  id: Exclude<TabId, 'home'>;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string; strokeWidth?: number }>;
}

export const HomeView: React.FC<HomeViewProps> = ({
  todayCount,
  totalCount,
  tasbeehSummary,
  quranLastReadLabel,
  sunnahSummary,
  scholarBookmarksCount,
  naatFavoritesCount,
  worldElevation,
  prayerLocation,
  prayerAsrMethod,
  prayerOffsets,
  onSendDurood,
  onResetToday,
  onNavigateTab,
  onOpenPrayerTimes,
  onOpenScholarsLibrary,
  onOpenNaatLibrary,
  onOpenZikrEMustafa,
  onOpenTabeer,
}) => {
  const { t } = useLanguage();

  const tasbeehTargetText =
    tasbeehSummary.target !== null
      ? `${tasbeehSummary.count.toLocaleString()} / ${tasbeehSummary.target.toLocaleString()}`
      : `${tasbeehSummary.count.toLocaleString()} (Unlimited)`;

  const journeyShortcuts: JourneyShortcut[] = [
    {
      id: 'worship',
      title: `${t.navWorship} · Digital Tasbeeh`,
      subtitle: `${tasbeehSummary.label} · ${tasbeehTargetText}`,
      icon: HeartHandshake,
    },
    {
      id: 'quran',
      title: t.navQuran,
      subtitle: quranLastReadLabel
        ? `Last read: ${quranLastReadLabel}`
        : '114 Surahs & 30 Paras with Arabic, translation & audio',
      icon: BookOpen,
    },
    {
      id: 'explore',
      title: t.navExplore,
      subtitle: `${t.zikrCentralTitle} · ${t.tabHadees} · ${t.tabCalendar} (${sunnahSummary.completed}/${sunnahSummary.total})`,
      icon: Compass,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Live Namaz Countdown Meter & Sehri/Iftar at Very Top of Home */}
      <NamazCountdownMeter
        location={prayerLocation}
        asrMethod={prayerAsrMethod}
        offsets={prayerOffsets}
        variant="home"
        onOpenPrayerTimes={onOpenPrayerTimes}
      />

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col">
          <MereNabiHeroCard
            todayCount={todayCount}
            totalCount={totalCount}
            onSendDurood={onSendDurood}
            onResetToday={onResetToday}
            onOpenZikrEMustafa={onOpenZikrEMustafa}
          />
        </div>

        <section
          aria-labelledby="journey-heading"
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-line bg-card p-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              {t.coreSections}
            </p>
            <h2
              id="journey-heading"
              className="mt-1 text-lg font-bold tracking-tight text-ink"
            >
              {t.continueJourney}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {t.journeySubtitle}
            </p>

            <div className="mt-4 divide-y divide-line border-t border-line">
              {journeyShortcuts.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateTab(item.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-3 py-3 text-start transition-colors duration-150 hover:bg-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink rounded-lg px-2 -mx-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
                        <Icon className="h-5 w-5" strokeWidth={1.9} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-ink truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-muted truncate">{item.subtitle}</div>
                      </div>
                    </div>
                    <ChevronRight
                      className="h-4 w-4 shrink-0 text-muted rtl:rotate-180"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
            <span className="font-semibold text-brand-ink">{t.homeTipLabel}</span> {t.homeTipBody}
          </div>
        </section>
      </div>

      {/* Automatic World Elevation Card */}
      <WorldElevationCard elevation={worldElevation} />

      {/* Central Featured Card: Zikr-e-Mustafa ﷺ */}
      <section
        aria-labelledby="home-zikr-mustafa-heading"
        className="mt-6 rounded-2xl border border-gold/55 bg-card p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-brand text-gold">
              <Sparkles className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                {t.zikrCentralKicker}
              </p>
              <h2
                id="home-zikr-mustafa-heading"
                className="mt-0.5 text-xl font-bold tracking-tight text-ink"
              >
                {t.zikrCentralTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t.zikrCentralDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenZikrEMustafa}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer"
          >
            <span>{t.openZikrBtn}</span>
            <ChevronRight
              className="h-4 w-4 text-gold rtl:rotate-180"
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>
      </section>

      {/* Quick-Access Grid: Naat Library, Scholars Library & Khwabon Ki Tabeer */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section
          aria-labelledby="home-naat-heading"
          className="flex flex-col justify-between rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-brand text-gold">
              <Headphones className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                {t.naatHomeKicker}
              </p>
              <h2
                id="home-naat-heading"
                className="mt-0.5 text-lg font-bold tracking-tight text-ink"
              >
                {t.naatHomeTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted tabular-nums">
                {t.naatHomeDesc}
                {naatFavoritesCount > 0 ? ` · ${naatFavoritesCount} Favorites` : ''}
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onOpenNaatLibrary}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-ink/60 bg-inset px-5 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer"
            >
              <span>{t.openNaatBtn}</span>
              <ChevronRight
                className="h-4 w-4 text-gold rtl:rotate-180"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        <section
          aria-labelledby="home-library-heading"
          className="flex flex-col justify-between rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-brand text-gold">
              <Library className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                {t.libraryKicker}
              </p>
              <h2
                id="home-library-heading"
                className="mt-0.5 text-lg font-bold tracking-tight text-ink"
              >
                {t.libraryTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted tabular-nums">
                14 Classic Books · Kanzul Iman, Hadaeq-e-Bakhshish, Fatawa Razawiyyah &amp;
                Safeena-e-Bakhshish
                {scholarBookmarksCount > 0 ? ` · ${scholarBookmarksCount} Saved` : ''}
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onOpenScholarsLibrary}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-ink/60 bg-inset px-5 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer"
            >
              <span>{t.openLibraryBtn}</span>
              <ChevronRight
                className="h-4 w-4 text-gold rtl:rotate-180"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        <section
          aria-labelledby="home-tabeer-heading"
          className="flex flex-col justify-between rounded-2xl border border-line bg-card p-5 sm:p-6"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-brand text-gold">
              <Moon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold">
                {t.tabeerKicker}
              </p>
              <h2
                id="home-tabeer-heading"
                className="mt-0.5 text-lg font-bold tracking-tight text-ink"
              >
                {t.tabeerTitle}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {t.tabeerDesc}
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onOpenTabeer}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-ink/60 bg-inset px-5 py-2.5 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand hover:text-on-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer"
            >
              <span>{t.openTabeerBtn}</span>
              <ChevronRight
                className="h-4 w-4 text-gold rtl:rotate-180"
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
