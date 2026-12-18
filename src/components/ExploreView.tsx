import React from 'react';
import {
  BookHeart,
  Calendar,
  CheckSquare,
  Headphones,
  Library,
  Moon,
  ScrollText,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import type { AzanSourceId } from '../data/azanSources';
import type { NaatTrack } from '../data/naatLibraryData';
import type { CustomThemeConfig, FontScale, ThemeMode } from '../hooks/useAppSettings';
import type { AzanPrayerAlerts } from '../hooks/useAzanAlerts';
import type { GreetingPlaybackKind } from '../hooks/useGreetingFarewellAudio';
import type { HijriCountryView } from '../hooks/useHijriAdjustments';
import type { LocalAccountProfile } from '../hooks/useLocalAccount';
import type { NaatPlaybackState, NaatRepeatMode } from '../hooks/useNaatPlayer';
import type { AppRoute, ExploreSection, ZikrSectionFilter } from '../types/navigation';
import { DailyDuasCard } from './DailyDuasCard';
import { HadeesSectionCard } from './HadeesSectionCard';
import { InstallShareCard } from './InstallShareCard';
import { IslamicCalendarCard } from './IslamicCalendarCard';
import { KhwabonKiTabeerCard } from './KhwabonKiTabeerCard';
import { NaatLibraryCard } from './NaatLibraryCard';
import { PrivacyPolicyCard } from './PrivacyPolicyCard';
import { ScholarsLibraryCard } from './ScholarsLibraryCard';
import { SettingsView } from './SettingsView';
import { SunnahChecklistCard } from './SunnahChecklistCard';
import { ZikrEMustafaView } from './ZikrEMustafaView';

interface ExploreViewProps {
  route: AppRoute;
  onSelectSection: (section: ExploreSection) => void;
  onSelectZikrFilter: (filter: ZikrSectionFilter) => void;
  onSelectHadeesTopic: (topic: string) => void;
  onOpenHadees: (id: string) => void;
  onSelectScholar: (id: 'aala-hazrat' | 'tajush-shariah') => void;
  onOpenBook: (bookId: string) => void;
  onBack: () => void;
  onBackHome: () => void;
  onOpenAzanSettings: () => void;
  durood: {
    todayCount: number;
    totalCount: number;
    sendDurood: () => void;
  };
  sunnah: {
    completedIds: string[];
    completedCount: number;
    totalCount: number;
    toggleHabit: (id: string) => void;
    resetToday: () => void;
  };
  hadeesBookmarks: {
    savedIds: string[];
    isBookmarked: (id: string) => boolean;
    toggleBookmark: (id: string) => void;
  };
  scholarBookmarks: {
    bookmarkedBookIds: string[];
    isBookBookmarked: (bookId: string) => boolean;
    toggleBookBookmark: (bookId: string) => void;
  };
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
  hijri: {
    indiaAdjust: number;
    saudiAdjust: number;
    activeCountry: HijriCountryView;
    adjustCountry: (country: HijriCountryView, delta: -1 | 1) => void;
    resetCountry: (country: HijriCountryView) => void;
    setActiveCountry: (country: HijriCountryView) => void;
  };
  naatPlayer: {
    currentTrack: NaatTrack | null;
    playbackState: NaatPlaybackState;
    repeatMode: NaatRepeatMode;
    currentTimeSec: number;
    durationSec: number;
    errorMessage: string | null;
    favoriteIds: string[];
    isFavorite: (trackId: string) => boolean;
    toggleFavorite: (trackId: string) => void;
    playTrack: (track: NaatTrack, queue?: NaatTrack[]) => Promise<void>;
    togglePlayPause: (fallbackTrack?: NaatTrack) => Promise<void>;
    stopPlayback: () => void;
    playNext: () => void;
    playPrevious: () => void;
    cycleRepeatMode: () => void;
    seekTo: (seconds: number) => void;
  };
  offlineNaats: {
    savedIds: string[];
    busyTrackId: string | null;
    offlineError: string | null;
    clearOfflineError: () => void;
    isTrackSaved: (trackId: string) => boolean;
    saveTrackOffline: (track: NaatTrack) => Promise<boolean>;
    downloadTrackFile: (track: NaatTrack) => Promise<boolean>;
    removeOfflineTrack: (track: NaatTrack) => Promise<void>;
  };
  settings: {
    themeMode: ThemeMode;
    setThemeMode: (mode: ThemeMode) => void;
    customTheme: CustomThemeConfig;
    updateCustomTheme: (patch: Partial<CustomThemeConfig>) => void;
    accountProfile: LocalAccountProfile;
    signInAccount: (name: string, email?: string) => boolean;
    continueAsGuest: () => void;
    fontScale: FontScale;
    setFontScale: (scale: FontScale) => void;
    azanSourceId: AzanSourceId;
    azanAlerts: AzanPrayerAlerts;
    prayerLocationLabel: string;
    resetAzanPrefs: () => void;
    greetingAudioEnabled: boolean;
    playingGreetingKind: GreetingPlaybackKind;
    setGreetingAudioEnabled: (enabled: boolean) => void;
    onPlaySalamAudio: () => void;
    onPlayKhudaHafizAudio: () => void;
    onTriggerExitWithFarewell: () => void;
    quranBookmarksCount: number;
    tasbeehCurrent: number;
    tasbeehLifetime: number;
    clearAllLocalData: () => void;
  };
}

export const ExploreView: React.FC<ExploreViewProps> = ({
  route,
  onSelectSection,
  onSelectZikrFilter,
  onSelectHadeesTopic,
  onOpenHadees,
  onSelectScholar,
  onOpenBook,
  onBack,
  onBackHome,
  onOpenAzanSettings,
  durood,
  sunnah,
  hadeesBookmarks,
  scholarBookmarks,
  offlinePdfs,
  hijri,
  naatPlayer,
  offlineNaats,
  settings,
}) => {
  const { t } = useLanguage();
  const activeSection = route.exploreSection;

  const exploreTabs: Array<{
    id: ExploreSection;
    label: string;
    icon: React.FC<{ className?: string; strokeWidth?: number }>;
  }> = [
    { id: 'zikr-e-mustafa', label: t.tabZikr, icon: Sparkles },
    { id: 'naat', label: t.tabNaat, icon: Headphones },
    { id: 'duas', label: t.tabDuas, icon: BookHeart },
    { id: 'hadees', label: t.tabHadees, icon: ScrollText },
    { id: 'scholars', label: t.tabScholars, icon: Library },
    { id: 'calendar', label: t.tabCalendar, icon: Calendar },
    { id: 'tabeer', label: t.tabTabeer, icon: Moon },
    { id: 'sunnah', label: t.tabSunnah, icon: CheckSquare },
    { id: 'install', label: t.tabInstall, icon: Smartphone },
    { id: 'settings', label: t.tabSettings, icon: Settings },
    { id: 'privacy', label: t.tabPrivacy, icon: ShieldCheck },
  ];

  const inDetailView =
    (activeSection === 'hadees' && route.hadeesId !== null) ||
    (activeSection === 'scholars' && route.bookId !== null);

  return (
    <div>
      {!inDetailView && (
        <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
          <div
            role="tablist"
            aria-label="Explore sections"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-line bg-card p-1.5"
          >
            {exploreTabs.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectSection(item.id)}
                  className={`flex min-h-[44px] grow items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-brand text-on-brand'
                      : 'text-muted hover:bg-inset hover:text-ink'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-gold' : 'text-muted'
                    }`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
        {activeSection === 'zikr-e-mustafa' && (
          <ZikrEMustafaView
            activeFilter={route.zikrFilter}
            onSelectFilter={onSelectZikrFilter}
            todayDuroodCount={durood.todayCount}
            totalDuroodCount={durood.totalCount}
            onSendDurood={durood.sendDurood}
            onBackHome={onBackHome}
          />
        )}

        {activeSection === 'naat' && (
          <NaatLibraryCard player={naatPlayer} offlineAudio={offlineNaats} />
        )}

        {activeSection === 'duas' && <DailyDuasCard />}

        {activeSection === 'hadees' && (
          <HadeesSectionCard
            selectedTopic={route.hadeesTopic}
            selectedHadeesId={route.hadeesId}
            onSelectTopic={onSelectHadeesTopic}
            onOpenHadees={onOpenHadees}
            onBackToList={onBack}
            savedIds={hadeesBookmarks.savedIds}
            isBookmarked={hadeesBookmarks.isBookmarked}
            onToggleBookmark={hadeesBookmarks.toggleBookmark}
          />
        )}

        {activeSection === 'scholars' && (
          <ScholarsLibraryCard
            selectedScholarId={route.scholarId}
            selectedBookId={route.bookId}
            onSelectScholar={onSelectScholar}
            onOpenBook={onOpenBook}
            onBackToLibrary={onBack}
            bookmarkedBookIds={scholarBookmarks.bookmarkedBookIds}
            isBookBookmarked={scholarBookmarks.isBookBookmarked}
            onToggleBookBookmark={scholarBookmarks.toggleBookBookmark}
            offlinePdfs={offlinePdfs}
          />
        )}

        {activeSection === 'calendar' && (
          <IslamicCalendarCard
            indiaAdjust={hijri.indiaAdjust}
            saudiAdjust={hijri.saudiAdjust}
            activeCountry={hijri.activeCountry}
            onAdjustCountry={hijri.adjustCountry}
            onResetCountry={hijri.resetCountry}
            onSelectActiveCountry={hijri.setActiveCountry}
          />
        )}

        {activeSection === 'tabeer' && <KhwabonKiTabeerCard />}

        {activeSection === 'sunnah' && (
          <SunnahChecklistCard
            completedIds={sunnah.completedIds}
            completedCount={sunnah.completedCount}
            totalCount={sunnah.totalCount}
            onToggleHabit={sunnah.toggleHabit}
            onResetToday={sunnah.resetToday}
          />
        )}

        {activeSection === 'install' && <InstallShareCard />}

        {activeSection === 'settings' && (
          <SettingsView
            themeMode={settings.themeMode}
            onSelectThemeMode={settings.setThemeMode}
            customTheme={settings.customTheme}
            onUpdateCustomTheme={settings.updateCustomTheme}
            accountProfile={settings.accountProfile}
            onSignInAccount={settings.signInAccount}
            onContinueAsGuest={settings.continueAsGuest}
            fontScale={settings.fontScale}
            onSelectFontScale={settings.setFontScale}
            azanSourceId={settings.azanSourceId}
            azanAlerts={settings.azanAlerts}
            prayerLocationLabel={settings.prayerLocationLabel}
            onResetAzanPrefs={settings.resetAzanPrefs}
            onOpenAzanSettings={onOpenAzanSettings}
            greetingAudioEnabled={settings.greetingAudioEnabled}
            playingGreetingKind={settings.playingGreetingKind}
            onToggleGreetingAudio={settings.setGreetingAudioEnabled}
            onPlaySalamAudio={settings.onPlaySalamAudio}
            onPlayKhudaHafizAudio={settings.onPlayKhudaHafizAudio}
            onTriggerExitWithFarewell={settings.onTriggerExitWithFarewell}
            onOpenPrivacy={() => onSelectSection('privacy')}
            localDataSummary={{
              duroodToday: durood.todayCount,
              duroodTotal: durood.totalCount,
              tasbeehCurrent: settings.tasbeehCurrent,
              tasbeehLifetime: settings.tasbeehLifetime,
              quranBookmarks: settings.quranBookmarksCount,
              hadeesBookmarks: hadeesBookmarks.savedIds.length,
              scholarBookmarks: scholarBookmarks.bookmarkedBookIds.length,
              offlinePdfCount: offlinePdfs.savedIds.length,
              naatFavoritesCount: naatPlayer.favoriteIds.length,
              offlineNaatsCount: offlineNaats.savedIds.length,
              sunnahCompleted: sunnah.completedCount,
              sunnahTotal: sunnah.totalCount,
            }}
            onClearAllLocalData={settings.clearAllLocalData}
          />
        )}

        {activeSection === 'privacy' && (
          <PrivacyPolicyCard onBackToSettings={() => onSelectSection('settings')} />
        )}
      </div>
    </div>
  );
};
