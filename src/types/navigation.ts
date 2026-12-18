export type TabId = 'home' | 'quran' | 'worship' | 'explore';

export type WorshipSection = 'tasbeeh' | 'prayers' | 'qibla';

export type ExploreSection =
  | 'zikr-e-mustafa'
  | 'naat'
  | 'duas'
  | 'hadees'
  | 'scholars'
  | 'calendar'
  | 'tabeer'
  | 'sunnah'
  | 'install'
  | 'settings'
  | 'privacy';

export type ZikrSectionFilter = 'all' | 'seerah' | 'shaan' | 'durood' | 'asma';

export interface AppRoute {
  tab: TabId;
  quranSurah: number | null;
  quranPara: number | null;
  quranAyah: number | null;
  worshipSection: WorshipSection;
  exploreSection: ExploreSection;
  zikrFilter: ZikrSectionFilter;
  hadeesTopic: string;
  hadeesId: string | null;
  scholarId: 'aala-hazrat' | 'tajush-shariah';
  bookId: string | null;
}

export interface NavTab {
  id: TabId;
  label: string;
}

export const INITIAL_ROUTE: AppRoute = {
  tab: 'home',
  quranSurah: null,
  quranPara: null,
  quranAyah: null,
  worshipSection: 'tasbeeh',
  exploreSection: 'zikr-e-mustafa',
  zikrFilter: 'all',
  hadeesTopic: 'All',
  hadeesId: null,
  scholarId: 'aala-hazrat',
  bookId: null,
};
