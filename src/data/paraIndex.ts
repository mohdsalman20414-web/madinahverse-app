export interface QuranParaMeta {
  number: number;
  name: string;
  arabicName: string;
  startSurah: number;
  startAyah: number;
  endSurah: number;
  endAyah: number;
}

export const QURAN_PARA_INDEX: QuranParaMeta[] = [
  { number: 1, name: 'Alif Lam Meem', arabicName: 'الم', startSurah: 1, startAyah: 1, endSurah: 2, endAyah: 141 },
  { number: 2, name: 'Sayaqool', arabicName: 'سَيَقُولُ', startSurah: 2, startAyah: 142, endSurah: 2, endAyah: 252 },
  { number: 3, name: 'Tilkal Rusul', arabicName: 'تِلْكَ الرُّسُلُ', startSurah: 2, startAyah: 253, endSurah: 3, endAyah: 92 },
  { number: 4, name: 'Lan Tanalu', arabicName: 'لَنْ تَنَالُوا', startSurah: 3, startAyah: 93, endSurah: 4, endAyah: 23 },
  { number: 5, name: 'Wal Mohsanat', arabicName: 'وَالْمُحْصَنَاتُ', startSurah: 4, startAyah: 24, endSurah: 4, endAyah: 147 },
  { number: 6, name: 'La Yuhibbullah', arabicName: 'لَا يُحِبُّ اللَّهُ', startSurah: 4, startAyah: 148, endSurah: 5, endAyah: 81 },
  { number: 7, name: "Wa Idha Sami'u", arabicName: 'وَإِذَا سَمِعُوا', startSurah: 5, startAyah: 82, endSurah: 6, endAyah: 110 },
  { number: 8, name: 'Wa Law Annana', arabicName: 'وَلَوْ أَنَّنَا', startSurah: 6, startAyah: 111, endSurah: 7, endAyah: 87 },
  { number: 9, name: "Qal Al-Mala'u", arabicName: 'قَالَ الْمَلَأُ', startSurah: 7, startAyah: 88, endSurah: 8, endAyah: 40 },
  { number: 10, name: "Wa A'lamu", arabicName: 'وَاعْلَمُوا', startSurah: 8, startAyah: 41, endSurah: 9, endAyah: 92 },
  { number: 11, name: "Ya'tadhiruna", arabicName: 'يَعْتَذِرُونَ', startSurah: 9, startAyah: 93, endSurah: 11, endAyah: 5 },
  { number: 12, name: 'Wa Ma Min Dabbah', arabicName: 'وَمَا مِنْ دَابَّةٍ', startSurah: 11, startAyah: 6, endSurah: 12, endAyah: 52 },
  { number: 13, name: 'Wa Ma Ubarri’u', arabicName: 'وَمَا أُبَرِّئُ', startSurah: 12, startAyah: 53, endSurah: 14, endAyah: 52 },
  { number: 14, name: 'Rubama', arabicName: 'رُبَمَا', startSurah: 15, startAyah: 1, endSurah: 16, endAyah: 128 },
  { number: 15, name: 'Subhanalladhi', arabicName: 'سُبْحَانَ الَّذِي', startSurah: 17, startAyah: 1, endSurah: 18, endAyah: 74 },
  { number: 16, name: 'Qal Alam', arabicName: 'قَالَ أَلَمْ', startSurah: 18, startAyah: 75, endSurah: 20, endAyah: 135 },
  { number: 17, name: 'Iqtaraba Lin-Nas', arabicName: 'اقْتَرَبَ لِلنَّاسِ', startSurah: 21, startAyah: 1, endSurah: 22, endAyah: 78 },
  { number: 18, name: 'Qad Aflaha', arabicName: 'قَدْ أَفْلَحَ', startSurah: 23, startAyah: 1, endSurah: 25, endAyah: 20 },
  { number: 19, name: 'Wa Qalalladhina', arabicName: 'وَقَالَ الَّذِينَ', startSurah: 25, startAyah: 21, endSurah: 27, endAyah: 55 },
  { number: 20, name: 'Amman Khalaqa', arabicName: 'أَمَّنْ خَلَقَ', startSurah: 27, startAyah: 56, endSurah: 29, endAyah: 45 },
  { number: 21, name: 'Utlu Ma Uhiya', arabicName: 'اتْلُ مَا أُوحِيَ', startSurah: 29, startAyah: 46, endSurah: 33, endAyah: 30 },
  { number: 22, name: 'Wa Man Yaqnut', arabicName: 'وَمَنْ يَقْنُتْ', startSurah: 33, startAyah: 31, endSurah: 36, endAyah: 27 },
  { number: 23, name: 'Wa Mali', arabicName: 'وَمَا لِيَ', startSurah: 36, startAyah: 28, endSurah: 39, endAyah: 31 },
  { number: 24, name: 'Faman Azlamu', arabicName: 'فَمَنْ أَظْلَمُ', startSurah: 39, startAyah: 32, endSurah: 41, endAyah: 46 },
  { number: 25, name: 'Ilayhi Yuraddu', arabicName: 'إِلَيْهِ يُرَدُّ', startSurah: 41, startAyah: 47, endSurah: 45, endAyah: 37 },
  { number: 26, name: 'Ha Meem', arabicName: 'حم', startSurah: 46, startAyah: 1, endSurah: 51, endAyah: 30 },
  { number: 27, name: 'Qala Fama Khatbukum', arabicName: 'قَالَ فَمَا خَطْبُكُمْ', startSurah: 51, startAyah: 31, endSurah: 57, endAyah: 29 },
  { number: 28, name: "Qad Sami'allahu", arabicName: 'قَدْ سَمِعَ اللَّهُ', startSurah: 58, startAyah: 1, endSurah: 66, endAyah: 12 },
  { number: 29, name: 'Tabarakalladhi', arabicName: 'تَبَارَكَ الَّذِي', startSurah: 67, startAyah: 1, endSurah: 77, endAyah: 50 },
  { number: 30, name: "Amma Yatasa'alun", arabicName: 'عَمَّ يَتَسَاءَلُونَ', startSurah: 78, startAyah: 1, endSurah: 114, endAyah: 6 },
];

export const QUICK_PARA_NUMBERS = [1, 15, 29, 30];
