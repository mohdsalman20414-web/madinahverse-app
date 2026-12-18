export interface SeerahPhase {
  id: string;
  phaseNumber: string;
  period: string;
  title: string;
  arabicTitle: string;
  urduHindiSummary: string;
  englishSummary: string;
  keyLesson: string;
}

export interface ShaanMention {
  id: string;
  title: string;
  reference: string;
  arabic: string;
  transliteration: string;
  urduHindi: string;
  english: string;
}

export interface DuroodFormula {
  id: string;
  title: string;
  occasion: string;
  arabic: string;
  transliteration: string;
  urduHindiMeaning: string;
  englishMeaning: string;
}

export interface AsmaUnNabiItem {
  id: string;
  number: number;
  arabic: string;
  transliteration: string;
  meaning: string;
  reflection: string;
}

export const SEERAH_PHASES: SeerahPhase[] = [
  {
    id: 'makkah-birth',
    phaseNumber: 'Phase 01',
    period: '570–610 CE · Makkah',
    title: 'Blessed Birth & Upbringing in Makkah',
    arabicTitle: 'الْوِلَادَةُ الْمُبَارَكَةُ وَالنَّشْأَةُ بِمَكَّةَ',
    urduHindiSummary:
      '12 Rabi-ul-Awwal (Aam-ul-Feel) ko Makkah Mukarramah mein Sayyida Aminah رضي الله عنها ke ghar Aap ﷺ ki wiladat hui. Bachpan se hi Aap ﷺ ki sachai aur amanatdari ki wajah se ahle Makkah Aap ﷺ ko As-Sadiq aur Al-Amin keh kar pukarte the.',
    englishSummary:
      'Born in Makkah al-Mukarramah in the Year of the Elephant (12 Rabi al-Awwal, c. 570 CE) to Sayyidah Aminah and Sayyiduna Abdullah, the Prophet ﷺ grew up under the loving care of Abdul Muttalib and Abu Talib. Long before prophethood, all of Makkah knew him as As-Sadiq (the Truthful) and Al-Amin (the Trustworthy).',
    keyLesson: 'Integrity, gentleness toward orphans, and trustworthiness in every trust.',
  },
  {
    id: 'prophethood-wahi',
    phaseNumber: 'Phase 02',
    period: '610–622 CE · Cave Hira & Makkah',
    title: 'Prophethood, First Revelation & Patience',
    arabicTitle: 'الْبَعْثَةُ النَّبَوِيَّةُ وَنُزُولُ الْوَحْيِ',
    urduHindiSummary:
      'Chalis saal ki umr mein Ghaar-e-Hira mein pehli wahi "Iqra" nazil hui. Terah baras tak Aap ﷺ ne sabr, hikmat aur rahmat ke sath Tawheed ka paigham diya aur Shab-e-Mi’raj mein Allah Ta’ala ke khaas qurb aur paanch namazon ka tohfa Ummah ko mila.',
    englishSummary:
      'At forty years of age in the stillness of Cave Hira, Jibril (alayhis salam) brought the first revelation: "Read in the name of your Lord." Supported steadfastly by Sayyidah Khadijah (radiyallahu anha), the Prophet ﷺ endured hardship with unmatched forgiveness and was honored with Al-Isra wal-Mi’raj, bringing the gift of five daily prayers.',
    keyLesson: 'Steadfastness in truth and returning harshness with forbearance and prayer.',
  },
  {
    id: 'hijrah-madinah',
    phaseNumber: 'Phase 03',
    period: '622 CE · 1 AH',
    title: 'The Blessed Hijrah to Madinah al-Munawwarah',
    arabicTitle: 'الْهِجْرَةُ النَّبَوِيَّةُ إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ',
    urduHindiSummary:
      'Allah ke hukm se Aap ﷺ ne Sayyiduna Abu Bakr Siddiq رضي الله عنه ke sath Madinah Munawwarah ki taraf Hijrat farmai. Masjid-e-Quba aur Masjid-e-Nabawi ﷺ ki tameer ke sath Muhajireen aur Ansar ke darmiyan bhaichare ki be-misaal buniyad rakhi.',
    englishSummary:
      'Guided by divine command alongside Sayyiduna Abu Bakr as-Siddiq (radiyallahu anhu), the Prophet ﷺ migrated to Madinah, where residents welcomed him with joy. He established Masjid Quba and Masjid an-Nabawi, uniting the Muhajirun and Ansar in sacred brotherhood.',
    keyLesson: 'Trust in Allah in perilous moments and building communities rooted in brotherhood.',
  },
  {
    id: 'madinah-mercy',
    phaseNumber: 'Phase 04',
    period: '622–631 CE · 1–10 AH',
    title: 'Life in Madinah & Peaceful Conquest of Makkah',
    arabicTitle: 'الْحَيَاةُ فِي الْمَدِينَةِ وَفَتْحُ مَكَّةَ',
    urduHindiSummary:
      'Madinah mein Aap ﷺ ne adl, meesaq aur rahmat ka nizam qayam kiya. Fatah Makkah ke din jab saare dushman samne the, tab bhi Aap ﷺ ne aam maafi ka elan farmaya: "Aaj tum par koi malamat nahi, jao tum sab azaad ho."',
    englishSummary:
      'In Madinah, the Prophet ﷺ taught justice, neighborly care, and mercy toward animals, elders, and children alike. Upon entering Makkah victorious in 8 AH without bloodshed, he forgave those who had persecuted him for years, declaring: "No blame is upon you today."',
    keyLesson: 'True strength is forgiveness when one holds power.',
  },
  {
    id: 'farewell-legacy',
    phaseNumber: 'Phase 05',
    period: '632 CE · 10–11 AH',
    title: 'Farewell Pilgrimage & Eternal Legacy',
    arabicTitle: 'حَجَّةُ الْوَدَاعِ وَالْأُسْوَةُ الْحَسَنَةُ',
    urduHindiSummary:
      'Khutba-e-Hajjatul Wada mein Aap ﷺ ne insani barabari, khawateen ke huqooq, amanat aur Quran-o-Sunnat ko mazbooti se thamne ki wasiyat farmai. Rabi-ul-Awwal 11 AH mein Aap ﷺ ne parda farmaya, aur Aap ﷺ ki seerat qiyamat tak ke liye roshni hai.',
    englishSummary:
      'In his Farewell Sermon at Arafat, the Prophet ﷺ proclaimed universal human equality, sanctity of life and property, and care for families, leaving behind the Qur’an and his Sunnah. His blessed resting place in Madinah remains the heart’s destination of peace and Salawat.',
    keyLesson: 'Hold fast to the Quran, Sunnah, humility, and compassion for all creation.',
  },
];

export const SHAAN_MENTIONS: ShaanMention[] = [
  {
    id: 'rahmatul-lil-alameen',
    title: 'Mercy to All the Worlds',
    reference: 'Surah Al-Anbiya (21:107)',
    arabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
    transliteration: 'Wa ma arsalnaka illa rahmatan lil-‘alameen',
    urduHindi: 'Aur Humne tumhein na bheja magar tamam jahanon ke liye rahmat bana kar.',
    english: 'And We have not sent you [O Muhammad ﷺ] except as a mercy to all the worlds.',
  },
  {
    id: 'khuluqin-azeem',
    title: 'Exalted Moral Character',
    reference: 'Surah Al-Qalam (68:4)',
    arabic: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
    transliteration: 'Wa innaka la‘ala khuluqin ‘azeem',
    urduHindi: 'Aur beshak tumhari khoobiyan (akhlaq) bohot buland martabe par hain.',
    english: 'And indeed, you are of a tremendous, noble character.',
  },
  {
    id: 'salawat-command',
    title: 'Allah & His Angels Send Salawat',
    reference: 'Surah Al-Ahzab (33:56)',
    arabic:
      'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
    transliteration:
      'Innallaha wa mala’ikatahu yusalluna ‘alan-Nabiyy; ya ayyuhal-ladhina amanu sallu ‘alayhi wa sallimu taslima',
    urduHindi:
      'Beshak Allah aur uske farishte Nabi ﷺ par durood bhejte hain; aye imaan walo! Tum bhi un par durood aur khoob salam bhejo.',
    english:
      'Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, send blessings upon him and greet him with abundant peace.',
  },
  {
    id: 'sirajam-munira',
    title: 'The Radiant Lamp of Guidance',
    reference: 'Surah Al-Ahzab (33:45–46)',
    arabic:
      'يَا أَيُّهَا النَّبِيُّ إِنَّا أَرْسَلْنَاكَ شَاهِدًا وَمُبَشِّرًا وَنَذِيرًا ۝ وَدَاعِيًا إِلَى اللَّهِ بِإِذْنِهِ وَسِرَاجًا مُّنِيرًا',
    transliteration:
      'Ya ayyuhan-Nabiyyu inna arsalnaka shahidan wa mubashshiran wa nadhira, wa da‘iyan ilallahi bi-idhnihi wa sirajam munira',
    urduHindi:
      'Aye Nabi! Beshak Humne tumhein gawah, khushkhabri dene wala, darane wala, Allah ke hukm se uski taraf bulane wala aur chamakta hua aftab bana kar bheja.',
    english:
      'O Prophet, indeed We have sent you as a witness, a bearer of glad tidings, a warner, a caller to Allah by His permission, and an illuminating lamp.',
  },
  {
    id: 'hadith-love',
    title: 'Love for the Prophet ﷺ Completes Faith',
    reference: 'Sahih al-Bukhari (15) & Sahih Muslim (44)',
    arabic:
      'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ',
    transliteration:
      'La yu’minu ahadukum hatta akuna ahabba ilayhi min walidihi wa waladihi wan-nasi ajma‘in',
    urduHindi:
      'Tum mein se koi momin kamil nahi ho sakta jab tak main uske nazdeek uske waalid, aulaad aur tamaam logon se zyada mehboob na ho jaun.',
    english:
      'None of you truly attains complete faith until I am dearer to him than his father, his child, and all of humanity.',
  },
  {
    id: 'hadith-character',
    title: 'Perfection of Noble Character',
    reference: 'Al-Muwatta & Musnad Ahmad (8952)',
    arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ',
    transliteration: 'Innama bu‘ithtu li-utammima makarimal-akhlaq',
    urduHindi: 'Mujhe is liye bheja gaya hai ke main behtareen akhlaq ko mukammal karun.',
    english: 'I have only been sent to perfect noble moral character.',
  },
];

export const DUROOD_FORMULAS: DuroodFormula[] = [
  {
    id: 'durood-ibrahimi',
    title: 'Durood-e-Ibrahimi',
    occasion: 'Recited in Daily Salah & Tasbeeh',
    arabic:
      'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَّجِيدٌ ۝ اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَّجِيدٌ',
    transliteration:
      'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammadin kama sallayta ‘ala Ibrahima wa ‘ala ali Ibrahima innaka Hamidum Majid. Allahumma barik ‘ala Muhammadin wa ‘ala ali Muhammadin kama barakta ‘ala Ibrahima wa ‘ala ali Ibrahima innaka Hamidum Majid.',
    urduHindiMeaning:
      'Aye Allah! Rehmat bhej Muhammad ﷺ par aur Aal-e-Muhammad par jaisa Tu ne rehmat bheji Ibrahim عليه السلام aur Aal-e-Ibrahim par; beshak Tu taarif ke laiq aur buzurg hai. Aye Allah! Barkat nazil farma Muhammad ﷺ aur Aal-e-Muhammad par jaisa Tu ne barkat nazil farmai Ibrahim عليه السلام aur Aal-e-Ibrahim par.',
    englishMeaning:
      'O Allah, bestow mercy upon Muhammad ﷺ and upon the family of Muhammad as You bestowed mercy upon Ibrahim and upon the family of Ibrahim; indeed You are Praiseworthy, Glorious. O Allah, bless Muhammad ﷺ and the family of Muhammad as You blessed Ibrahim and the family of Ibrahim; indeed You are Praiseworthy, Glorious.',
  },
  {
    id: 'durood-daily',
    title: 'Concise Daily Durood Sharif',
    occasion: 'Walking, Resting & Continuous Zikr',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ وَسَلِّمْ',
    transliteration: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammadin wa sallim',
    urduHindiMeaning:
      'Aye Allah! Muhammad ﷺ aur unki Aal par rehmat aur salamati bhej.',
    englishMeaning:
      'O Allah, send mercy, peace, and blessings upon Prophet Muhammad ﷺ and his family.',
  },
  {
    id: 'durood-short',
    title: 'Short Salawat of Remembrance',
    occasion: 'Quick 100x Daily Goal & Every Mention of the Prophet ﷺ',
    arabic: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    transliteration: 'Sallallahu ‘alayhi wa sallam',
    urduHindiMeaning: 'Allah Ta’ala ki rehmat aur salamati ho Aap ﷺ par.',
    englishMeaning: 'May Allah send peace and blessings upon him.',
  },
  {
    id: 'durood-ummi',
    title: 'Durood-e-Jumu’ah (Friday Salawat)',
    occasion: 'Recommended on Jumu’ah (80x after Asr)',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ النَّبِيِّ الْأُمِّيِّ وَعَلَىٰ آلِهِ وَسَلِّمْ تَسْلِيمًا',
    transliteration:
      'Allahumma salli ‘ala Muhammadin-in-Nabiyyil-Ummiyyi wa ‘ala alihi wa sallim taslima',
    urduHindiMeaning:
      'Aye Allah! Apne Nabi-e-Ummi Hazrat Muhammad ﷺ aur unki Aal par rehmat aur kamil salamati bhej.',
    englishMeaning:
      'O Allah, send blessings upon Muhammad, the Unlettered Prophet ﷺ, and upon his family, and grant abundant peace.',
  },
  {
    id: 'salaam-madinah',
    title: 'As-Salatu Was-Salam (Greeting of Love)',
    occasion: 'After Prayer, Gatherings & Entering Masjid',
    arabic: 'الصَّلَاةُ وَالسَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ',
    transliteration: 'As-salatu was-salamu ‘alayka Ya RasulAllah ﷺ',
    urduHindiMeaning: 'Ya RasulAllah ﷺ! Aap par Allah ka durood aur salam ho.',
    englishMeaning: 'Peace and blessings be upon you, O Messenger of Allah ﷺ.',
  },
];

export const ASMA_UN_NABI: AsmaUnNabiItem[] = [
  {
    id: 'muhammad',
    number: 1,
    arabic: 'مُحَمَّد ﷺ',
    transliteration: 'Muhammad',
    meaning: 'The Praised One',
    reflection: 'Praised continually in the heavens and on earth across every generation.',
  },
  {
    id: 'ahmad',
    number: 2,
    arabic: 'أَحْمَد ﷺ',
    transliteration: 'Ahmad',
    meaning: 'The Most Praiseworthy',
    reflection: 'He who praises Allah most deeply and whose praise is elevated above all.',
  },
  {
    id: 'mustafa',
    number: 3,
    arabic: 'مُصْطَفَى ﷺ',
    transliteration: 'Al-Mustafa',
    meaning: 'The Chosen One',
    reflection: 'Selected by Allah’s wisdom to carry the final and universal message.',
  },
  {
    id: 'rahmatul-lil-alameen',
    number: 4,
    arabic: 'رَحْمَةٌ لِّلْعَالَمِينَ ﷺ',
    transliteration: 'Rahmatul-lil-‘Alameen',
    meaning: 'Mercy to All Worlds',
    reflection: 'His compassion embraces humanity, animals, creation, and every era.',
  },
  {
    id: 'habibullah',
    number: 5,
    arabic: 'حَبِيبُ اللَّهِ ﷺ',
    transliteration: 'Habibullah',
    meaning: 'The Beloved of Allah',
    reflection: 'Honored with divine love and closeness above every created being.',
  },
  {
    id: 'khatam-un-nabiyyin',
    number: 6,
    arabic: 'خَاتَمُ النَّبِيِّينَ ﷺ',
    transliteration: 'Khatam-un-Nabiyyin',
    meaning: 'Seal of the Prophets',
    reflection: 'The final Messenger completing the chain of divine revelation.',
  },
  {
    id: 'as-sadiq',
    number: 7,
    arabic: 'الصَّادِقُ ﷺ',
    transliteration: 'As-Sadiq',
    meaning: 'The Truthful',
    reflection: 'His words, promises, and heart never departed from pure truth.',
  },
  {
    id: 'al-amin',
    number: 8,
    arabic: 'الْأَمِينُ ﷺ',
    transliteration: 'Al-Amin',
    meaning: 'The Trustworthy',
    reflection: 'Even opponents entrusted their valuables to him in Makkah.',
  },
  {
    id: 'sirajum-munir',
    number: 9,
    arabic: 'سِرَاجٌ مُّنِيرٌ ﷺ',
    transliteration: 'Sirajam Munira',
    meaning: 'Illuminating Lamp',
    reflection: 'Disperses spiritual darkness and lights the straight path to Allah.',
  },
  {
    id: 'rauf-rahim',
    number: 10,
    arabic: 'رَءُوفٌ رَّحِيمٌ ﷺ',
    transliteration: 'Ra’ufur Rahim',
    meaning: 'Deeply Kind & Merciful',
    reflection: 'Named in Surah At-Tawbah (9:128) for his tender concern for believers.',
  },
  {
    id: 'shafi',
    number: 11,
    arabic: 'شَفِيعُ الْمُذْنِبِينَ ﷺ',
    transliteration: 'Shafi‘ul-Mudhnibeen',
    meaning: 'Intercessor for Seekers of Forgiveness',
    reflection: 'Hope of the Ummah on the Day of Judgment by Allah’s permission.',
  },
  {
    id: 'shahid',
    number: 12,
    arabic: 'شَاهِدٌ ﷺ',
    transliteration: 'Shahid',
    meaning: 'The Witness',
    reflection: 'Bears truthful witness to faith, sincerity, and divine guidance.',
  },
  {
    id: 'mubashshir',
    number: 13,
    arabic: 'مُبَشِّرٌ ﷺ',
    transliteration: 'Mubashshir',
    meaning: 'Bearer of Glad Tidings',
    reflection: 'Brings hope of Allah’s forgiveness, mercy, and Paradise.',
  },
  {
    id: 'nadhir',
    number: 14,
    arabic: 'نَذِيرٌ ﷺ',
    transliteration: 'Nadhir',
    meaning: 'Gentle Warner',
    reflection: 'Calls hearts back from heedlessness with sincerity and care.',
  },
  {
    id: 'taha',
    number: 15,
    arabic: 'طٰهٰ ﷺ',
    transliteration: 'Ta-Ha',
    meaning: 'Pure Guide',
    reflection: 'An affectionate Qur’anic address revealing his honor before Allah.',
  },
  {
    id: 'yasin',
    number: 16,
    arabic: 'يٰسٓ ﷺ',
    transliteration: 'Ya-Sin',
    meaning: 'Chief of Messengers',
    reflection: 'Opening of the Heart of the Qur’an affirming his Prophetic mission.',
  },
];

export function formatDuroodForShare(formula: DuroodFormula): string {
  return [
    formula.title,
    '',
    formula.arabic,
    formula.transliteration,
    '',
    `English: ${formula.englishMeaning}`,
    `Urdu/Hindi: ${formula.urduHindiMeaning}`,
    '',
    '— Shared from Jannat Ka Safar',
  ].join('\n');
}
