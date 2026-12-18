import { HADEES_COLLECTION } from '../data/hadeesCollection';
import { QURAN_PARA_INDEX } from '../data/paraIndex';
import { SCHOLARS_DATA } from '../data/scholarsData';
import { findSurahMetaByNumber } from '../data/surahIndex';
import type { AppRoute, ExploreSection, WorshipSection, ZikrSectionFilter } from '../types/navigation';

const WORSHIP_LABELS: Record<WorshipSection, string> = {
  tasbeeh: 'Digital Tasbeeh',
  prayers: 'Prayer Times & Azan',
  qibla: 'Qibla Compass',
};

const EXPLORE_LABELS: Record<ExploreSection, string> = {
  'zikr-e-mustafa': 'Zikr-e-Mustafa ﷺ',
  naat: 'Naat-e-Rasool ﷺ',
  duas: 'Daily Duas',
  hadees: 'Hadees Mubarak',
  scholars: 'Aala Hazrat & Tajush Shariah Library',
  calendar: 'Islamic Calendar',
  tabeer: 'Khwabon Ki Tabeer',
  sunnah: 'Sunnah Checklist',
  install: 'Install & Share',
  settings: 'Settings',
  privacy: 'Privacy & Conditions',
};

const ZIKR_FILTER_LABELS: Record<ZikrSectionFilter, string> = {
  all: 'Zikr-e-Mustafa ﷺ',
  seerah: 'Seerah & Mubarak Zindagi',
  shaan: 'Shaan-e-Mustafa ﷺ',
  durood: 'Durood & Salawat Corner',
  asma: 'Asma-un-Nabi ﷺ',
};

export function getRouteLabel(route: AppRoute): string {
  if (route.tab === 'home') {
    return 'Home';
  }

  if (route.tab === 'quran') {
    if (route.quranSurah !== null) {
      const surah = findSurahMetaByNumber(route.quranSurah);
      return surah ? `Surah ${surah.name}` : `Surah ${route.quranSurah}`;
    }
    if (route.quranPara !== null) {
      const para = QURAN_PARA_INDEX.find((p) => p.number === route.quranPara);
      return para ? `Para ${para.number} · ${para.name}` : `Para ${route.quranPara}`;
    }
    return 'Quran Index';
  }

  if (route.tab === 'worship') {
    return WORSHIP_LABELS[route.worshipSection];
  }

  // Explore tab
  if (route.exploreSection === 'zikr-e-mustafa') {
    return ZIKR_FILTER_LABELS[route.zikrFilter];
  }

  if (route.exploreSection === 'hadees') {
    if (route.hadeesId) {
      const entry = HADEES_COLLECTION.find((h) => h.id === route.hadeesId);
      return entry ? entry.title : 'Hadees Detail';
    }
    if (route.hadeesTopic !== 'All') {
      return `Hadees · ${route.hadeesTopic}`;
    }
  }

  if (route.exploreSection === 'scholars') {
    if (route.bookId) {
      for (const scholar of SCHOLARS_DATA) {
        const book = scholar.books.find((b) => b.id === route.bookId);
        if (book) return book.title;
      }
      return 'Book Reader';
    }
    return route.scholarId === 'tajush-shariah'
      ? 'Tajush Shariah Library'
      : 'Aala Hazrat Library';
  }

  return EXPLORE_LABELS[route.exploreSection];
}

export function getBackBarLabels(
  route: AppRoute,
  previousRoute: AppRoute | null,
): { currentTitle: string; backTargetLabel: string } {
  return {
    currentTitle: getRouteLabel(route),
    backTargetLabel: previousRoute ? getRouteLabel(previousRoute) : 'Home',
  };
}
