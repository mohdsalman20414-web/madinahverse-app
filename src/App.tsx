import { useEffect, useMemo } from 'react';
import { BottomNavBar } from './components/BottomNavBar';
import { ExploreView } from './components/ExploreView';
import { GreetingAudioBanner } from './components/GreetingAudioBanner';
import { HomeView } from './components/HomeView';
import { OfflineBanner } from './components/OfflineBanner';
import { NaatMiniPlayerBar } from './components/NaatMiniPlayerBar';
import { QuranView } from './components/QuranView';
import { StickyBackBar } from './components/StickyBackBar';
import { TopHeader } from './components/TopHeader';
import { WorshipView } from './components/WorshipView';
import { LanguageProvider } from './contexts/LanguageContext';
import { getDhikrById } from './data/dhikrPresets';
import { useAppNavigation } from './hooks/useAppNavigation';
import { useAppSettings } from './hooks/useAppSettings';
import { useAzanAlerts } from './hooks/useAzanAlerts';
import { useDuroodCounter } from './hooks/useDuroodCounter';
import { useGreetingFarewellAudio } from './hooks/useGreetingFarewellAudio';
import { useHadeesBookmarks } from './hooks/useHadeesBookmarks';
import { useHijriAdjustments } from './hooks/useHijriAdjustments';
import { useLocalAccount } from './hooks/useLocalAccount';
import { useNaatPlayer } from './hooks/useNaatPlayer';
import { useOfflineNaatAudio } from './hooks/useOfflineNaatAudio';
import { useOfflinePdfs } from './hooks/useOfflinePdfs';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { usePrayerSettings } from './hooks/usePrayerSettings';
import { useQuranReader } from './hooks/useQuranReader';
import { useScholarBookBookmarks } from './hooks/useScholarBookBookmarks';
import { useSunnahChecklist } from './hooks/useSunnahChecklist';
import { useTasbeehCounter } from './hooks/useTasbeehCounter';
import { useWorldElevation } from './hooks/useWorldElevation';
import { getTodayDates } from './utils/dates';
import { getBackBarLabels } from './utils/routeLabels';

export default function App() {
  const {
    route,
    previousRoute,
    canGoBack,
    navigate,
    goBack,
    selectBottomTab,
  } = useAppNavigation();

  const isOnline = useOnlineStatus();
  const appSettings = useAppSettings();
  const greetingAudio = useGreetingFarewellAudio(appSettings.greetingAudioEnabled);
  const hijriAdjustments = useHijriAdjustments();
  const offlinePdfs = useOfflinePdfs(isOnline);
  const offlineNaats = useOfflineNaatAudio(isOnline);
  const naatPlayer = useNaatPlayer(offlineNaats.resolvePlayableSource);
  const worldElevation = useWorldElevation(isOnline);

  const dates = useMemo(
    () =>
      getTodayDates(new Date(), {
        indiaAdjust: hijriAdjustments.indiaAdjust,
        saudiAdjust: hijriAdjustments.saudiAdjust,
        activeCountry: hijriAdjustments.activeCountry,
      }),
    [
      hijriAdjustments.indiaAdjust,
      hijriAdjustments.saudiAdjust,
      hijriAdjustments.activeCountry,
    ],
  );

  const account = useLocalAccount();
  const durood = useDuroodCounter(dates.dayKey);
  const tasbeeh = useTasbeehCounter();
  const prayerSettings = usePrayerSettings();
  const azanAlerts = useAzanAlerts({
    location: prayerSettings.location,
    asrMethod: prayerSettings.asrMethod,
    offsets: prayerSettings.offsets,
  });
  const quran = useQuranReader();
  const sunnah = useSunnahChecklist(dates.dayKey);
  const hadeesBookmarks = useHadeesBookmarks();
  const scholarBookmarks = useScholarBookBookmarks();
  const activeDhikr = getDhikrById(tasbeeh.selectedDhikr, tasbeeh.customZikrText);

  useEffect(() => {
    const gpsData = worldElevation.data;
    if (!gpsData || gpsData.mode !== 'gps') return;

    const shouldSync =
      !prayerSettings.hasPersistedSettings || prayerSettings.location.mode === 'gps';
    if (!shouldSync) return;

    const moved =
      Math.abs(prayerSettings.location.lat - gpsData.lat) > 0.002 ||
      Math.abs(prayerSettings.location.lng - gpsData.lng) > 0.002 ||
      prayerSettings.location.city !== gpsData.city ||
      prayerSettings.location.area !== gpsData.area;

    if (moved) {
      prayerSettings.setGpsLocation(gpsData.lat, gpsData.lng, {
        area: gpsData.area,
        city: gpsData.city,
        region: gpsData.region,
        country: gpsData.country,
        accuracyMeters: gpsData.accuracyMeters,
      });
    }
  }, [
    worldElevation.data,
    prayerSettings.hasPersistedSettings,
    prayerSettings.location.mode,
    prayerSettings.location.lat,
    prayerSettings.location.lng,
    prayerSettings.location.city,
    prayerSettings.location.area,
    prayerSettings.setGpsLocation,
  ]);

  const quranLastReadLabel = quran.lastRead
    ? `${quran.lastRead.surahName} · Ayah ${quran.lastRead.ayahNumber}`
    : null;

  const backBarLabels = useMemo(
    () => getBackBarLabels(route, previousRoute),
    [route, previousRoute],
  );

  const openScholarsLibrary = () => {
    navigate({
      tab: 'explore',
      exploreSection: 'scholars',
      bookId: null,
    });
  };

  const openZikrEMustafa = () => {
    navigate({
      tab: 'explore',
      exploreSection: 'zikr-e-mustafa',
      zikrFilter: 'all',
    });
  };

  const openTabeer = () => {
    navigate({
      tab: 'explore',
      exploreSection: 'tabeer',
      hadeesId: null,
      bookId: null,
    });
  };

  const openNaatLibrary = () => {
    navigate({
      tab: 'explore',
      exploreSection: 'naat',
      hadeesId: null,
      bookId: null,
    });
  };

  const openPrayerTimes = () => {
    navigate({
      tab: 'worship',
      worshipSection: 'prayers',
    });
  };

  const openSettings = () => {
    navigate({
      tab: 'explore',
      exploreSection: 'settings',
      hadeesId: null,
      bookId: null,
    });
  };

  const clearAllLocalData = () => {
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const key = window.localStorage.key(i);
        if (
          key &&
          (key.startsWith('jannat_ka_safar_') ||
            key === 'jks_theme' ||
            key === 'jks_custom_theme' ||
            key === 'jks_language' ||
            key === 'jks_greeting_farewell_audio')
        ) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => window.localStorage.removeItem(key));
    } catch {
      // Ignore storage errors
    }

    durood.resetAll();
    tasbeeh.resetAll();
    quran.resetAll();
    sunnah.resetToday();
    hadeesBookmarks.clearAll();
    scholarBookmarks.clearAll();
    prayerSettings.resetAll();
    azanAlerts.resetAzanPrefs();
    hijriAdjustments.resetAll();
    void offlinePdfs.clearAllOfflinePdfs();
    naatPlayer.stopPlayback();
    naatPlayer.clearFavorites();
    void offlineNaats.clearAllOfflineNaats();
    appSettings.resetAppSettings();
    account.continueAsGuest();
  };

  const isSettingsOpen = route.tab === 'explore' && route.exploreSection === 'settings';
  const isNaatLibraryOpen = route.tab === 'explore' && route.exploreSection === 'naat';
  const greetingName =
    account.profile.mode === 'signed_in' && account.profile.name ? account.profile.name : null;

  return (
    <LanguageProvider language={appSettings.language} setLanguage={appSettings.setLanguage}>
      <div className="min-h-[100dvh] bg-canvas text-ink pb-20">
        <TopHeader
          hijriDate={dates.hijri}
          gregorianDate={dates.gregorian}
          greetingName={greetingName}
          isHome={route.tab === 'home'}
          elevation={worldElevation}
          isSettingsOpen={isSettingsOpen}
          onOpenSettings={openSettings}
        />
        {canGoBack && (
          <StickyBackBar
            currentTitle={backBarLabels.currentTitle}
            backTargetLabel={backBarLabels.backTargetLabel}
            onBack={goBack}
          />
        )}
        <OfflineBanner />
        <GreetingAudioBanner
          enabled={appSettings.greetingAudioEnabled}
          playingKind={greetingAudio.playingKind}
          autoplayBlocked={greetingAudio.autoplayBlocked}
          audioUnavailable={greetingAudio.audioUnavailable}
          statusMessage={greetingAudio.statusMessage}
          bannerDismissed={greetingAudio.bannerDismissed}
          exitScreenVisible={greetingAudio.exitScreenVisible}
          onPlaySalam={greetingAudio.playSalam}
          onPlayKhudaHafiz={greetingAudio.playKhudaHafiz}
          onTriggerExit={greetingAudio.triggerExitWithFarewell}
          onCloseExitScreen={greetingAudio.closeExitScreen}
          onDismissBanner={greetingAudio.dismissBanner}
        />
        <NaatMiniPlayerBar
          track={naatPlayer.currentTrack}
          playbackState={naatPlayer.playbackState}
          visible={!isNaatLibraryOpen}
          onTogglePlayPause={() => void naatPlayer.togglePlayPause()}
          onNext={naatPlayer.playNext}
          onOpenNaatLibrary={openNaatLibrary}
          onStop={naatPlayer.stopPlayback}
        />

        <main>
          {route.tab === 'home' && (
            <HomeView
              todayCount={durood.todayCount}
              totalCount={durood.totalCount}
              tasbeehSummary={{
                label: activeDhikr.label,
                count: tasbeeh.currentCount,
                target: tasbeeh.activeTarget,
              }}
              quranLastReadLabel={quranLastReadLabel}
              sunnahSummary={{
                completed: sunnah.completedCount,
                total: sunnah.totalCount,
              }}
              scholarBookmarksCount={scholarBookmarks.bookmarkedBookIds.length}
              naatFavoritesCount={naatPlayer.favoriteIds.length}
              worldElevation={worldElevation}
              prayerLocation={prayerSettings.location}
              prayerAsrMethod={prayerSettings.asrMethod}
              prayerOffsets={prayerSettings.offsets}
              onSendDurood={durood.sendDurood}
              onResetToday={durood.resetToday}
              onNavigateTab={selectBottomTab}
              onOpenPrayerTimes={openPrayerTimes}
              onOpenScholarsLibrary={openScholarsLibrary}
              onOpenNaatLibrary={openNaatLibrary}
              onOpenZikrEMustafa={openZikrEMustafa}
              onOpenTabeer={openTabeer}
            />
          )}

          {route.tab === 'quran' && (
            <QuranView
              selectedSurahNumber={route.quranSurah}
              selectedParaNumber={route.quranPara}
              focusAyah={route.quranAyah}
              lastRead={quran.lastRead}
              bookmarks={quran.bookmarks}
              showTransliteration={quran.showTransliteration}
              showTranslation={quran.showTranslation}
              arabicScale={quran.arabicScale}
              isBookmarked={quran.isBookmarked}
              onOpenSurah={(surahNumber, ayahNumber) =>
                navigate({
                  tab: 'quran',
                  quranSurah: surahNumber,
                  quranPara: null,
                  quranAyah: ayahNumber ?? null,
                })
              }
              onOpenPara={(paraNumber) =>
                navigate({
                  tab: 'quran',
                  quranPara: paraNumber,
                  quranSurah: null,
                  quranAyah: null,
                })
              }
              onBackToList={goBack}
              onMarkLastRead={quran.markLastRead}
              onToggleBookmark={quran.toggleBookmark}
              onToggleTransliteration={quran.toggleTransliteration}
              onToggleTranslation={quran.toggleTranslation}
              onToggleArabicScale={quran.toggleArabicScale}
            />
          )}

          {route.tab === 'worship' && (
            <WorshipView
              activeSection={route.worshipSection}
              onSelectSection={(worshipSection) =>
                navigate({
                  tab: 'worship',
                  worshipSection,
                })
              }
              tasbeeh={tasbeeh}
              prayerSettings={prayerSettings}
              azanAlerts={azanAlerts}
            />
          )}

          {route.tab === 'explore' && (
            <ExploreView
              route={route}
              onSelectSection={(exploreSection) =>
                navigate({
                  tab: 'explore',
                  exploreSection,
                  zikrFilter: 'all',
                  hadeesId: null,
                  bookId: null,
                })
              }
              onSelectZikrFilter={(zikrFilter) => navigate({ zikrFilter })}
              onSelectHadeesTopic={(hadeesTopic) =>
                navigate({ hadeesTopic, hadeesId: null })
              }
              onOpenHadees={(hadeesId) => navigate({ hadeesId })}
              onSelectScholar={(scholarId) =>
                navigate({ scholarId, bookId: null })
              }
              onOpenBook={(bookId) => navigate({ bookId })}
              onBack={goBack}
              onBackHome={() =>
                navigate({
                  tab: 'home',
                  quranSurah: null,
                  quranPara: null,
                  quranAyah: null,
                  hadeesId: null,
                  bookId: null,
                })
              }
              onOpenAzanSettings={() =>
                navigate({
                  tab: 'worship',
                  worshipSection: 'prayers',
                })
              }
              durood={{
                todayCount: durood.todayCount,
                totalCount: durood.totalCount,
                sendDurood: durood.sendDurood,
              }}
              sunnah={sunnah}
              hadeesBookmarks={hadeesBookmarks}
              scholarBookmarks={scholarBookmarks}
              offlinePdfs={offlinePdfs}
              hijri={hijriAdjustments}
              naatPlayer={naatPlayer}
              offlineNaats={offlineNaats}
              settings={{
                themeMode: appSettings.themeMode,
                setThemeMode: appSettings.setThemeMode,
                customTheme: appSettings.customTheme,
                updateCustomTheme: appSettings.updateCustomTheme,
                accountProfile: account.profile,
                signInAccount: account.signIn,
                continueAsGuest: account.continueAsGuest,
                fontScale: appSettings.fontScale,
                setFontScale: appSettings.setFontScale,
                azanSourceId: azanAlerts.selectedSourceId,
                azanAlerts: azanAlerts.alerts,
                prayerLocationLabel: prayerSettings.location.label,
                resetAzanPrefs: azanAlerts.resetAzanPrefs,
                greetingAudioEnabled: appSettings.greetingAudioEnabled,
                playingGreetingKind: greetingAudio.playingKind,
                setGreetingAudioEnabled: (enabled) => {
                  appSettings.setGreetingAudioEnabled(enabled);
                  if (enabled) {
                    greetingAudio.reopenBanner();
                  }
                },
                onPlaySalamAudio: greetingAudio.playSalam,
                onPlayKhudaHafizAudio: greetingAudio.playKhudaHafiz,
                onTriggerExitWithFarewell: greetingAudio.triggerExitWithFarewell,
                quranBookmarksCount: quran.bookmarks.length,
                tasbeehCurrent: tasbeeh.currentCount,
                tasbeehLifetime: tasbeeh.lifetimeTotal,
                clearAllLocalData,
              }}
            />
          )}
        </main>

        <BottomNavBar activeTab={route.tab} onSelectTab={selectBottomTab} />
      </div>
    </LanguageProvider>
  );
}
