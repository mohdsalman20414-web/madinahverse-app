export interface QuranSurahMeta {
  number: number;
  name: string;
  arabicName: string;
  englishTitle: string;
  ayahCount: number;
  revelationType: 'Makki' | 'Madani';
}

export interface QuranAyah {
  number: number;
  arabic: string;
  transliteration: string;
  translation: string;
}

export interface QuranSurahContent {
  number: number;
  ayahs: QuranAyah[];
}

export const QURAN_SURAH_INDEX: QuranSurahMeta[] = [
  {
    "number": 1,
    "name": "Al-Faatiha",
    "arabicName": "ٱلْفَاتِحَةِ",
    "englishTitle": "The Opening",
    "ayahCount": 7,
    "revelationType": "Makki"
  },
  {
    "number": 2,
    "name": "Al-Baqara",
    "arabicName": "البَقَرَةِ",
    "englishTitle": "The Cow",
    "ayahCount": 286,
    "revelationType": "Madani"
  },
  {
    "number": 3,
    "name": "Aal-i-Imraan",
    "arabicName": "آلِ عِمۡرَانَ",
    "englishTitle": "The Family of Imraan",
    "ayahCount": 200,
    "revelationType": "Madani"
  },
  {
    "number": 4,
    "name": "An-Nisaa",
    "arabicName": "النِّسَاءِ",
    "englishTitle": "The Women",
    "ayahCount": 176,
    "revelationType": "Madani"
  },
  {
    "number": 5,
    "name": "Al-Maaida",
    "arabicName": "المَائـِدَةِ",
    "englishTitle": "The Table",
    "ayahCount": 120,
    "revelationType": "Madani"
  },
  {
    "number": 6,
    "name": "Al-An'aam",
    "arabicName": "الأَنۡعَامِ",
    "englishTitle": "The Cattle",
    "ayahCount": 165,
    "revelationType": "Makki"
  },
  {
    "number": 7,
    "name": "Al-A'raaf",
    "arabicName": "الأَعۡرَافِ",
    "englishTitle": "The Heights",
    "ayahCount": 206,
    "revelationType": "Makki"
  },
  {
    "number": 8,
    "name": "Al-Anfaal",
    "arabicName": "الأَنفَالِ",
    "englishTitle": "The Spoils of War",
    "ayahCount": 75,
    "revelationType": "Madani"
  },
  {
    "number": 9,
    "name": "At-Tawba",
    "arabicName": "التَّوۡبَةِ",
    "englishTitle": "The Repentance",
    "ayahCount": 129,
    "revelationType": "Madani"
  },
  {
    "number": 10,
    "name": "Yunus",
    "arabicName": "يُونُسَ",
    "englishTitle": "Jonas",
    "ayahCount": 109,
    "revelationType": "Makki"
  },
  {
    "number": 11,
    "name": "Hud",
    "arabicName": "هُودٍ",
    "englishTitle": "Hud",
    "ayahCount": 123,
    "revelationType": "Makki"
  },
  {
    "number": 12,
    "name": "Yusuf",
    "arabicName": "يُوسُفَ",
    "englishTitle": "Joseph",
    "ayahCount": 111,
    "revelationType": "Makki"
  },
  {
    "number": 13,
    "name": "Ar-Ra'd",
    "arabicName": "الرَّعۡدِ",
    "englishTitle": "The Thunder",
    "ayahCount": 43,
    "revelationType": "Madani"
  },
  {
    "number": 14,
    "name": "Ibrahim",
    "arabicName": "إِبۡرَاهِيمَ",
    "englishTitle": "Abraham",
    "ayahCount": 52,
    "revelationType": "Makki"
  },
  {
    "number": 15,
    "name": "Al-Hijr",
    "arabicName": "الحِجۡرِ",
    "englishTitle": "The Rock",
    "ayahCount": 99,
    "revelationType": "Makki"
  },
  {
    "number": 16,
    "name": "An-Nahl",
    "arabicName": "النَّحۡلِ",
    "englishTitle": "The Bee",
    "ayahCount": 128,
    "revelationType": "Makki"
  },
  {
    "number": 17,
    "name": "Al-Israa",
    "arabicName": "الإِسۡرَاءِ",
    "englishTitle": "The Night Journey",
    "ayahCount": 111,
    "revelationType": "Makki"
  },
  {
    "number": 18,
    "name": "Al-Kahf",
    "arabicName": "الكَهۡفِ",
    "englishTitle": "The Cave",
    "ayahCount": 110,
    "revelationType": "Makki"
  },
  {
    "number": 19,
    "name": "Maryam",
    "arabicName": "مَرۡيَمَ",
    "englishTitle": "Mary",
    "ayahCount": 98,
    "revelationType": "Makki"
  },
  {
    "number": 20,
    "name": "Taa-Haa",
    "arabicName": "طه",
    "englishTitle": "Taa-Haa",
    "ayahCount": 135,
    "revelationType": "Makki"
  },
  {
    "number": 21,
    "name": "Al-Anbiyaa",
    "arabicName": "الأَنبِيَاءِ",
    "englishTitle": "The Prophets",
    "ayahCount": 112,
    "revelationType": "Makki"
  },
  {
    "number": 22,
    "name": "Al-Hajj",
    "arabicName": "الحَجِّ",
    "englishTitle": "The Pilgrimage",
    "ayahCount": 78,
    "revelationType": "Madani"
  },
  {
    "number": 23,
    "name": "Al-Muminoon",
    "arabicName": "المُؤۡمِنُونَ",
    "englishTitle": "The Believers",
    "ayahCount": 118,
    "revelationType": "Makki"
  },
  {
    "number": 24,
    "name": "An-Noor",
    "arabicName": "النُّورِ",
    "englishTitle": "The Light",
    "ayahCount": 64,
    "revelationType": "Madani"
  },
  {
    "number": 25,
    "name": "Al-Furqaan",
    "arabicName": "الفُرۡقَانِ",
    "englishTitle": "The Criterion",
    "ayahCount": 77,
    "revelationType": "Makki"
  },
  {
    "number": 26,
    "name": "Ash-Shu'araa",
    "arabicName": "الشُّعَرَاءِ",
    "englishTitle": "The Poets",
    "ayahCount": 227,
    "revelationType": "Makki"
  },
  {
    "number": 27,
    "name": "An-Naml",
    "arabicName": "النَّمۡلِ",
    "englishTitle": "The Ant",
    "ayahCount": 93,
    "revelationType": "Makki"
  },
  {
    "number": 28,
    "name": "Al-Qasas",
    "arabicName": "القَصَصِ",
    "englishTitle": "The Stories",
    "ayahCount": 88,
    "revelationType": "Makki"
  },
  {
    "number": 29,
    "name": "Al-Ankaboot",
    "arabicName": "العَنكَبُوتِ",
    "englishTitle": "The Spider",
    "ayahCount": 69,
    "revelationType": "Makki"
  },
  {
    "number": 30,
    "name": "Ar-Room",
    "arabicName": "الرُّومِ",
    "englishTitle": "The Romans",
    "ayahCount": 60,
    "revelationType": "Makki"
  },
  {
    "number": 31,
    "name": "Luqman",
    "arabicName": "لُقۡمَانَ",
    "englishTitle": "Luqman",
    "ayahCount": 34,
    "revelationType": "Makki"
  },
  {
    "number": 32,
    "name": "As-Sajda",
    "arabicName": "السَّجۡدَةِ",
    "englishTitle": "The Prostration",
    "ayahCount": 30,
    "revelationType": "Makki"
  },
  {
    "number": 33,
    "name": "Al-Ahzaab",
    "arabicName": "الأَحۡزَابِ",
    "englishTitle": "The Clans",
    "ayahCount": 73,
    "revelationType": "Madani"
  },
  {
    "number": 34,
    "name": "Saba",
    "arabicName": "سَبَإٍ",
    "englishTitle": "Sheba",
    "ayahCount": 54,
    "revelationType": "Makki"
  },
  {
    "number": 35,
    "name": "Faatir",
    "arabicName": "فَاطِرٍ",
    "englishTitle": "The Originator",
    "ayahCount": 45,
    "revelationType": "Makki"
  },
  {
    "number": 36,
    "name": "Yaseen",
    "arabicName": "يسٓ",
    "englishTitle": "Yaseen",
    "ayahCount": 83,
    "revelationType": "Makki"
  },
  {
    "number": 37,
    "name": "As-Saaffaat",
    "arabicName": "الصَّافَّاتِ",
    "englishTitle": "Those drawn up in Ranks",
    "ayahCount": 182,
    "revelationType": "Makki"
  },
  {
    "number": 38,
    "name": "Saad",
    "arabicName": "صٓ",
    "englishTitle": "The letter Saad",
    "ayahCount": 88,
    "revelationType": "Makki"
  },
  {
    "number": 39,
    "name": "Az-Zumar",
    "arabicName": "الزُّمَرِ",
    "englishTitle": "The Groups",
    "ayahCount": 75,
    "revelationType": "Makki"
  },
  {
    "number": 40,
    "name": "Ghafir",
    "arabicName": "غَافِرٍ",
    "englishTitle": "The Forgiver",
    "ayahCount": 85,
    "revelationType": "Makki"
  },
  {
    "number": 41,
    "name": "Fussilat",
    "arabicName": "فُصِّلَتۡ",
    "englishTitle": "Explained in detail",
    "ayahCount": 54,
    "revelationType": "Makki"
  },
  {
    "number": 42,
    "name": "Ash-Shura",
    "arabicName": "الشُّورَىٰ",
    "englishTitle": "Consultation",
    "ayahCount": 53,
    "revelationType": "Makki"
  },
  {
    "number": 43,
    "name": "Az-Zukhruf",
    "arabicName": "الزُّخۡرُفِ",
    "englishTitle": "Ornaments of gold",
    "ayahCount": 89,
    "revelationType": "Makki"
  },
  {
    "number": 44,
    "name": "Ad-Dukhaan",
    "arabicName": "الدُّخَانِ",
    "englishTitle": "The Smoke",
    "ayahCount": 59,
    "revelationType": "Makki"
  },
  {
    "number": 45,
    "name": "Al-Jaathiya",
    "arabicName": "الجَاثِيَةِ",
    "englishTitle": "Crouching",
    "ayahCount": 37,
    "revelationType": "Makki"
  },
  {
    "number": 46,
    "name": "Al-Ahqaf",
    "arabicName": "الأَحۡقَافِ",
    "englishTitle": "The Dunes",
    "ayahCount": 35,
    "revelationType": "Makki"
  },
  {
    "number": 47,
    "name": "Muhammad",
    "arabicName": "مُحَمَّدٍ",
    "englishTitle": "Muhammad",
    "ayahCount": 38,
    "revelationType": "Madani"
  },
  {
    "number": 48,
    "name": "Al-Fath",
    "arabicName": "الفَتۡحِ",
    "englishTitle": "The Victory",
    "ayahCount": 29,
    "revelationType": "Madani"
  },
  {
    "number": 49,
    "name": "Al-Hujuraat",
    "arabicName": "الحُجُرَاتِ",
    "englishTitle": "The Inner Apartments",
    "ayahCount": 18,
    "revelationType": "Madani"
  },
  {
    "number": 50,
    "name": "Qaaf",
    "arabicName": "قٓ",
    "englishTitle": "The letter Qaaf",
    "ayahCount": 45,
    "revelationType": "Makki"
  },
  {
    "number": 51,
    "name": "Adh-Dhaariyat",
    "arabicName": "الذَّارِيَاتِ",
    "englishTitle": "The Winnowing Winds",
    "ayahCount": 60,
    "revelationType": "Makki"
  },
  {
    "number": 52,
    "name": "At-Tur",
    "arabicName": "الطُّورِ",
    "englishTitle": "The Mount",
    "ayahCount": 49,
    "revelationType": "Makki"
  },
  {
    "number": 53,
    "name": "An-Najm",
    "arabicName": "النَّجۡمِ",
    "englishTitle": "The Star",
    "ayahCount": 62,
    "revelationType": "Makki"
  },
  {
    "number": 54,
    "name": "Al-Qamar",
    "arabicName": "القَمَرِ",
    "englishTitle": "The Moon",
    "ayahCount": 55,
    "revelationType": "Makki"
  },
  {
    "number": 55,
    "name": "Ar-Rahmaan",
    "arabicName": "الرَّحۡمَٰن",
    "englishTitle": "The Beneficent",
    "ayahCount": 78,
    "revelationType": "Madani"
  },
  {
    "number": 56,
    "name": "Al-Waaqia",
    "arabicName": "الوَاقِعَةِ",
    "englishTitle": "The Inevitable",
    "ayahCount": 96,
    "revelationType": "Makki"
  },
  {
    "number": 57,
    "name": "Al-Hadid",
    "arabicName": "الحَدِيدِ",
    "englishTitle": "The Iron",
    "ayahCount": 29,
    "revelationType": "Madani"
  },
  {
    "number": 58,
    "name": "Al-Mujaadila",
    "arabicName": "المُجَادلَةِ",
    "englishTitle": "The Pleading Woman",
    "ayahCount": 22,
    "revelationType": "Madani"
  },
  {
    "number": 59,
    "name": "Al-Hashr",
    "arabicName": "الحَشۡرِ",
    "englishTitle": "The Exile",
    "ayahCount": 24,
    "revelationType": "Madani"
  },
  {
    "number": 60,
    "name": "Al-Mumtahana",
    "arabicName": "المُمۡتَحنَةِ",
    "englishTitle": "She that is to be examined",
    "ayahCount": 13,
    "revelationType": "Madani"
  },
  {
    "number": 61,
    "name": "As-Saff",
    "arabicName": "الصَّفِّ",
    "englishTitle": "The Ranks",
    "ayahCount": 14,
    "revelationType": "Madani"
  },
  {
    "number": 62,
    "name": "Al-Jumu'a",
    "arabicName": "الجُمُعَةِ",
    "englishTitle": "Friday",
    "ayahCount": 11,
    "revelationType": "Madani"
  },
  {
    "number": 63,
    "name": "Al-Munaafiqoon",
    "arabicName": "المُنَافِقُونَ",
    "englishTitle": "The Hypocrites",
    "ayahCount": 11,
    "revelationType": "Madani"
  },
  {
    "number": 64,
    "name": "At-Taghaabun",
    "arabicName": "التَّغَابُنِ",
    "englishTitle": "Mutual Disillusion",
    "ayahCount": 18,
    "revelationType": "Madani"
  },
  {
    "number": 65,
    "name": "At-Talaaq",
    "arabicName": "الطَّلَاقِ",
    "englishTitle": "Divorce",
    "ayahCount": 12,
    "revelationType": "Madani"
  },
  {
    "number": 66,
    "name": "At-Tahrim",
    "arabicName": "التَّحۡرِيمِ",
    "englishTitle": "The Prohibition",
    "ayahCount": 12,
    "revelationType": "Madani"
  },
  {
    "number": 67,
    "name": "Al-Mulk",
    "arabicName": "المُلۡكِ",
    "englishTitle": "The Sovereignty",
    "ayahCount": 30,
    "revelationType": "Makki"
  },
  {
    "number": 68,
    "name": "Al-Qalam",
    "arabicName": "القَلَمِ",
    "englishTitle": "The Pen",
    "ayahCount": 52,
    "revelationType": "Makki"
  },
  {
    "number": 69,
    "name": "Al-Haaqqa",
    "arabicName": "الحَاقَّةِ",
    "englishTitle": "The Reality",
    "ayahCount": 52,
    "revelationType": "Makki"
  },
  {
    "number": 70,
    "name": "Al-Ma'aarij",
    "arabicName": "المَعَارِجِ",
    "englishTitle": "The Ascending Stairways",
    "ayahCount": 44,
    "revelationType": "Makki"
  },
  {
    "number": 71,
    "name": "Nooh",
    "arabicName": "نُوحٍ",
    "englishTitle": "Noah",
    "ayahCount": 28,
    "revelationType": "Makki"
  },
  {
    "number": 72,
    "name": "Al-Jinn",
    "arabicName": "الجِنِّ",
    "englishTitle": "The Jinn",
    "ayahCount": 28,
    "revelationType": "Makki"
  },
  {
    "number": 73,
    "name": "Al-Muzzammil",
    "arabicName": "المُزَّمِّلِ",
    "englishTitle": "The Enshrouded One",
    "ayahCount": 20,
    "revelationType": "Makki"
  },
  {
    "number": 74,
    "name": "Al-Muddaththir",
    "arabicName": "المُدَّثِّرِ",
    "englishTitle": "The Cloaked One",
    "ayahCount": 56,
    "revelationType": "Makki"
  },
  {
    "number": 75,
    "name": "Al-Qiyaama",
    "arabicName": "القِيَامَةِ",
    "englishTitle": "The Resurrection",
    "ayahCount": 40,
    "revelationType": "Makki"
  },
  {
    "number": 76,
    "name": "Al-Insaan",
    "arabicName": "الإِنسَانِ",
    "englishTitle": "Man",
    "ayahCount": 31,
    "revelationType": "Madani"
  },
  {
    "number": 77,
    "name": "Al-Mursalaat",
    "arabicName": "المُرۡسَلَاتِ",
    "englishTitle": "The Emissaries",
    "ayahCount": 50,
    "revelationType": "Makki"
  },
  {
    "number": 78,
    "name": "An-Naba",
    "arabicName": "النَّبَإِ",
    "englishTitle": "The Announcement",
    "ayahCount": 40,
    "revelationType": "Makki"
  },
  {
    "number": 79,
    "name": "An-Naazi'aat",
    "arabicName": "النَّازِعَاتِ",
    "englishTitle": "Those who drag forth",
    "ayahCount": 46,
    "revelationType": "Makki"
  },
  {
    "number": 80,
    "name": "Abasa",
    "arabicName": "عَبَسَ",
    "englishTitle": "He frowned",
    "ayahCount": 42,
    "revelationType": "Makki"
  },
  {
    "number": 81,
    "name": "At-Takwir",
    "arabicName": "التَّكۡوِيرِ",
    "englishTitle": "The Overthrowing",
    "ayahCount": 29,
    "revelationType": "Makki"
  },
  {
    "number": 82,
    "name": "Al-Infitaar",
    "arabicName": "الانفِطَارِ",
    "englishTitle": "The Cleaving",
    "ayahCount": 19,
    "revelationType": "Makki"
  },
  {
    "number": 83,
    "name": "Al-Mutaffifin",
    "arabicName": "المُطَفِّفِينَ",
    "englishTitle": "Defrauding",
    "ayahCount": 36,
    "revelationType": "Makki"
  },
  {
    "number": 84,
    "name": "Al-Inshiqaaq",
    "arabicName": "الانشِقَاقِ",
    "englishTitle": "The Splitting Open",
    "ayahCount": 25,
    "revelationType": "Makki"
  },
  {
    "number": 85,
    "name": "Al-Burooj",
    "arabicName": "البُرُوجِ",
    "englishTitle": "The Constellations",
    "ayahCount": 22,
    "revelationType": "Makki"
  },
  {
    "number": 86,
    "name": "At-Taariq",
    "arabicName": "الطَّارِقِ",
    "englishTitle": "The Morning Star",
    "ayahCount": 17,
    "revelationType": "Makki"
  },
  {
    "number": 87,
    "name": "Al-A'laa",
    "arabicName": "الأَعۡلَىٰ",
    "englishTitle": "The Most High",
    "ayahCount": 19,
    "revelationType": "Makki"
  },
  {
    "number": 88,
    "name": "Al-Ghaashiya",
    "arabicName": "الغَاشِيَةِ",
    "englishTitle": "The Overwhelming",
    "ayahCount": 26,
    "revelationType": "Makki"
  },
  {
    "number": 89,
    "name": "Al-Fajr",
    "arabicName": "الفَجۡرِ",
    "englishTitle": "The Dawn",
    "ayahCount": 30,
    "revelationType": "Makki"
  },
  {
    "number": 90,
    "name": "Al-Balad",
    "arabicName": "البَلَدِ",
    "englishTitle": "The City",
    "ayahCount": 20,
    "revelationType": "Makki"
  },
  {
    "number": 91,
    "name": "Ash-Shams",
    "arabicName": "الشَّمۡسِ",
    "englishTitle": "The Sun",
    "ayahCount": 15,
    "revelationType": "Makki"
  },
  {
    "number": 92,
    "name": "Al-Lail",
    "arabicName": "اللَّيۡلِ",
    "englishTitle": "The Night",
    "ayahCount": 21,
    "revelationType": "Makki"
  },
  {
    "number": 93,
    "name": "Ad-Dhuhaa",
    "arabicName": "الضُّحَىٰ",
    "englishTitle": "The Morning Hours",
    "ayahCount": 11,
    "revelationType": "Makki"
  },
  {
    "number": 94,
    "name": "Ash-Sharh",
    "arabicName": "الشَّرۡحِ",
    "englishTitle": "The Consolation",
    "ayahCount": 8,
    "revelationType": "Makki"
  },
  {
    "number": 95,
    "name": "At-Tin",
    "arabicName": "التِّينِ",
    "englishTitle": "The Fig",
    "ayahCount": 8,
    "revelationType": "Makki"
  },
  {
    "number": 96,
    "name": "Al-Alaq",
    "arabicName": "العَلَقِ",
    "englishTitle": "The Clot",
    "ayahCount": 19,
    "revelationType": "Makki"
  },
  {
    "number": 97,
    "name": "Al-Qadr",
    "arabicName": "القَدۡرِ",
    "englishTitle": "The Power, Fate",
    "ayahCount": 5,
    "revelationType": "Makki"
  },
  {
    "number": 98,
    "name": "Al-Bayyina",
    "arabicName": "البَيِّنَةِ",
    "englishTitle": "The Evidence",
    "ayahCount": 8,
    "revelationType": "Madani"
  },
  {
    "number": 99,
    "name": "Az-Zalzala",
    "arabicName": "الزَّلۡزَلَةِ",
    "englishTitle": "The Earthquake",
    "ayahCount": 8,
    "revelationType": "Madani"
  },
  {
    "number": 100,
    "name": "Al-Aadiyaat",
    "arabicName": "العَادِيَاتِ",
    "englishTitle": "The Chargers",
    "ayahCount": 11,
    "revelationType": "Makki"
  },
  {
    "number": 101,
    "name": "Al-Qaari'a",
    "arabicName": "القَارِعَةِ",
    "englishTitle": "The Calamity",
    "ayahCount": 11,
    "revelationType": "Makki"
  },
  {
    "number": 102,
    "name": "At-Takaathur",
    "arabicName": "التَّكَاثُرِ",
    "englishTitle": "Competition",
    "ayahCount": 8,
    "revelationType": "Makki"
  },
  {
    "number": 103,
    "name": "Al-Asr",
    "arabicName": "العَصۡرِ",
    "englishTitle": "The Declining Day, Epoch",
    "ayahCount": 3,
    "revelationType": "Makki"
  },
  {
    "number": 104,
    "name": "Al-Humaza",
    "arabicName": "الهُمَزَةِ",
    "englishTitle": "The Traducer",
    "ayahCount": 9,
    "revelationType": "Makki"
  },
  {
    "number": 105,
    "name": "Al-Fil",
    "arabicName": "الفِيلِ",
    "englishTitle": "The Elephant",
    "ayahCount": 5,
    "revelationType": "Makki"
  },
  {
    "number": 106,
    "name": "Quraish",
    "arabicName": "قُرَيۡشٍ",
    "englishTitle": "Quraysh",
    "ayahCount": 4,
    "revelationType": "Makki"
  },
  {
    "number": 107,
    "name": "Al-Maa'un",
    "arabicName": "المَاعُونِ",
    "englishTitle": "Almsgiving",
    "ayahCount": 7,
    "revelationType": "Makki"
  },
  {
    "number": 108,
    "name": "Al-Kawthar",
    "arabicName": "الكَوۡثَرِ",
    "englishTitle": "Abundance",
    "ayahCount": 3,
    "revelationType": "Makki"
  },
  {
    "number": 109,
    "name": "Al-Kaafiroon",
    "arabicName": "الكَافِرُونَ",
    "englishTitle": "The Disbelievers",
    "ayahCount": 6,
    "revelationType": "Makki"
  },
  {
    "number": 110,
    "name": "An-Nasr",
    "arabicName": "النَّصۡرِ",
    "englishTitle": "Divine Support",
    "ayahCount": 3,
    "revelationType": "Madani"
  },
  {
    "number": 111,
    "name": "Al-Masad",
    "arabicName": "المَسَدِ",
    "englishTitle": "The Palm Fibre",
    "ayahCount": 5,
    "revelationType": "Makki"
  },
  {
    "number": 112,
    "name": "Al-Ikhlaas",
    "arabicName": "الإِخۡلَاصِ",
    "englishTitle": "Sincerity",
    "ayahCount": 4,
    "revelationType": "Makki"
  },
  {
    "number": 113,
    "name": "Al-Falaq",
    "arabicName": "الفَلَقِ",
    "englishTitle": "The Dawn",
    "ayahCount": 5,
    "revelationType": "Makki"
  },
  {
    "number": 114,
    "name": "An-Naas",
    "arabicName": "النَّاسِ",
    "englishTitle": "Mankind",
    "ayahCount": 6,
    "revelationType": "Makki"
  }
];

export const QUICK_SURAH_NUMBERS = [1, 36, 55, 67, 112, 114];

export function findSurahMetaByNumber(surahNumber: number): QuranSurahMeta | undefined {
  return QURAN_SURAH_INDEX.find((surah) => surah.number === surahNumber);
}

export function toArabicIndicDigits(value: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(value)
    .split('')
    .map((ch) => digits[Number.parseInt(ch, 10)] ?? ch)
    .join('');
}
