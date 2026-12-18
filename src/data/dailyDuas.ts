export type DuaCategory = 'morning' | 'evening' | 'travel' | 'sleep' | 'gratitude';

export interface DailyDua {
  id: string;
  category: DuaCategory;
  title: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  reference: string;
}

export const DUA_CATEGORIES: Array<{ id: 'all' | DuaCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'morning', label: 'Morning' },
  { id: 'evening', label: 'Evening' },
  { id: 'travel', label: 'Travel' },
  { id: 'sleep', label: 'Sleep' },
  { id: 'gratitude', label: 'Gratitude' },
];

export const DAILY_DUAS: DailyDua[] = [
  {
    id: 'morning-kingdom',
    category: 'morning',
    title: 'Upon Entering the Morning',
    arabic:
      'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'Asbahna wa asbaha l-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahu l-mulku wa lahu l-hamdu wa huwa ‘ala kulli shay’in qadir.',
    meaning:
      'We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    reference: 'Sahih Muslim 2723',
  },
  {
    id: 'morning-contentment',
    category: 'morning',
    title: 'Contentment in Faith',
    arabic:
      'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا',
    transliteration:
      'Raditu billahi rabba, wa bil-Islami dina, wa bi-Muhammadin sallallahu ‘alayhi wa sallama nabiyya.',
    meaning:
      'I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.',
    reference: 'Abu Dawud 5072',
  },
  {
    id: 'evening-kingdom',
    category: 'evening',
    title: 'Upon Entering the Evening',
    arabic:
      'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    transliteration:
      'Amsayna wa amsa l-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahu l-mulku wa lahu l-hamdu wa huwa ‘ala kulli shay’in qadir.',
    meaning:
      'We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah alone, without partner; to Him belongs all sovereignty and praise, and He is over all things omnipotent.',
    reference: 'Sahih Muslim 2723',
  },
  {
    id: 'evening-protection',
    category: 'evening',
    title: 'Seeking Evening Protection',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    transliteration: 'A‘udhu bi-kalimati llahi t-tammati min sharri ma khalaq.',
    meaning: 'I seek refuge in the perfect words of Allah from the evil of what He has created.',
    reference: 'Sahih Muslim 2709',
  },
  {
    id: 'travel-journey',
    category: 'travel',
    title: 'When Starting a Journey',
    arabic:
      'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ',
    transliteration:
      'Subhana lladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la-munqalibun.',
    meaning:
      'Glory be to Him who has subjected this to us, and we could never have it by our efforts. And indeed, to our Lord we will return.',
    reference: 'Surah Az-Zukhruf 43:13-14 · Muslim 1342',
  },
  {
    id: 'sleep-rest',
    category: 'sleep',
    title: 'Before Going to Sleep',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    transliteration: 'Bismika Allahumma amutu wa ahya.',
    meaning: 'In Your name, O Allah, I die and I live.',
    reference: 'Sahih al-Bukhari 6324',
  },
  {
    id: 'sleep-protection',
    category: 'sleep',
    title: 'Protection on the Day of Resurrection',
    arabic: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ',
    transliteration: 'Allahumma qini ‘adhabaka yawma tab‘athu ‘ibadak.',
    meaning: 'O Allah, protect me from Your punishment on the Day You resurrect Your servants.',
    reference: 'Abu Dawud 5045',
  },
  {
    id: 'gratitude-blessing',
    category: 'gratitude',
    title: 'Praise Upon Every Blessing',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
    transliteration: 'Al-hamdu lillahi lladhi bi-ni‘matihi tatimmu s-salihat.',
    meaning: 'All praise is for Allah by whose favor good deeds are accomplished.',
    reference: 'Ibn Majah 3803',
  },
  {
    id: 'gratitude-remembrance',
    category: 'gratitude',
    title: 'Help in Remembrance & Gratitude',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allahumma a‘inni ‘ala dhikrika, wa shukrika, wa husni ‘ibadatik.',
    meaning:
      'O Allah, help me to remember You, to give thanks to You, and to worship You in the best of manners.',
    reference: 'Abu Dawud 1522',
  },
];

export function formatDuaText(dua: DailyDua): string {
  return `${dua.title}\n\n${dua.arabic}\n\n${dua.transliteration}\n\n"${dua.meaning}"\n(${dua.reference}) — Shared via Jannat Ka Safar`;
}
