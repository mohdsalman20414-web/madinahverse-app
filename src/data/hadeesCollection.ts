export type HadeesTopic =
  | 'Durood & Love ﷺ'
  | 'Salah'
  | 'Akhlaq'
  | 'Parents'
  | 'Dua'
  | 'Charity';

export interface HadeesEntry {
  id: string;
  topic: HadeesTopic;
  title: string;
  arabic: string;
  urduRoman: string;
  english: string;
  reference: string;
}

export const HADEES_TOPICS: Array<'All' | 'Saved' | HadeesTopic> = [
  'All',
  'Saved',
  'Durood & Love ﷺ',
  'Salah',
  'Akhlaq',
  'Parents',
  'Dua',
  'Charity',
];

export const HADEES_COLLECTION: HadeesEntry[] = [
  {
    id: 'durood-tenfold',
    topic: 'Durood & Love ﷺ',
    title: 'Tenfold Blessings for One Durood',
    arabic: 'مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا',
    urduRoman:
      'Jo shakhs mujh par ek martaba Durood bhejta hai, Allah us par das martaba rehmat nazil farmata hai.',
    english:
      'Whoever sends blessings upon me once, Allah will send blessings upon him tenfold.',
    reference: 'Sahih Muslim 408',
  },
  {
    id: 'love-of-prophet',
    topic: 'Durood & Love ﷺ',
    title: 'True Faith & Love for the Prophet ﷺ',
    arabic:
      'لَا يُؤْمِنُ أَحَدُكُمْ حَتَّىٰ أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ',
    urduRoman:
      'Tum mein se koi momin nahi ho sakta jab tak main uske walid, uski aulad aur tamam logon se zyada mehboob na ho jaun.',
    english:
      'None of you truly believes until I am dearer to him than his father, his child, and all of mankind.',
    reference: 'Sahih al-Bukhari 15 · Sahih Muslim 44',
  },
  {
    id: 'salah-sujood',
    topic: 'Salah',
    title: 'Closeness to Allah in Sujood',
    arabic:
      'أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ',
    urduRoman:
      'Banda apne Rabb ke sabse zyada qareeb sajde ki halat mein hota hai, pas ismein kasrat se dua kiya karo.',
    english:
      'The closest a servant comes to his Lord is while he is in prostration, so increase your supplication therein.',
    reference: 'Sahih Muslim 482',
  },
  {
    id: 'salah-key-jannah',
    topic: 'Salah',
    title: 'The Key to Paradise',
    arabic: 'مِفْتَاحُ الْجَنَّةِ الصَّلَاةُ وَمِفْتَاحُ الصَّلَاةِ الطُّهُورُ',
    urduRoman: 'Jannat ki kunji namaz hai aur namaz ki kunji taharat (wuzu) hai.',
    english: 'The key to Paradise is Salah, and the key to Salah is purification.',
    reference: "Jami' at-Tirmidhi 4",
  },
  {
    id: 'akhlaq-perfection',
    topic: 'Akhlaq',
    title: 'Perfection of Noble Character',
    arabic: 'إِنَّمَا بُعِثْتُ لِأُتَمِّمَ مَكَارِمَ الْأَخْلَاقِ',
    urduRoman: 'Mujhe toh bas umda akhlaq ki takmeel ke liye bheja gaya hai.',
    english: 'I have only been sent to perfect noble moral character.',
    reference: 'Al-Adab al-Mufrad 273 · Musnad Ahmad',
  },
  {
    id: 'akhlaq-best-among-you',
    topic: 'Akhlaq',
    title: 'Best Among Believers',
    arabic: 'إِنَّ مِنْ خِيَارِكُمْ أَحْسَنَكُمْ أَخْلَاقًا',
    urduRoman: 'Beshak tum mein sabse behtar woh log hain jinke akhlaq sabse acche hain.',
    english: 'Indeed, the best among you are those who have the best manners and character.',
    reference: 'Sahih al-Bukhari 3559',
  },
  {
    id: 'parents-pleasure',
    topic: 'Parents',
    title: "Allah's Pleasure Through Parents",
    arabic: 'رِضَا الرَّبِّ فِي رِضَا الْوَالِدِ وَسَخَطُ الرَّبِّ فِي سَخَطِ الْوَالِدِ',
    urduRoman:
      'Rabb ki raza walid ki raza mein hai aur Rabb ki narazi walid ki narazi mein hai.',
    english:
      "The Lord's pleasure lies in the pleasure of the parent, and the Lord's displeasure lies in the displeasure of the parent.",
    reference: "Jami' at-Tirmidhi 1899",
  },
  {
    id: 'parents-mother-priority',
    topic: 'Parents',
    title: 'Honor Due to the Mother',
    arabic: 'أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أُمُّكَ، ثُمَّ أَبُوكَ',
    urduRoman:
      'Sabse zyada husn-e-sulook ki haqdar tumhari maa hai, phir tumhari maa, phir tumhari maa, aur phir tumhare walid.',
    english:
      'Most deserving of your good companionship is your mother, then your mother, then your mother, and then your father.',
    reference: 'Sahih al-Bukhari 5971 · Sahih Muslim 2548',
  },
  {
    id: 'dua-worship',
    topic: 'Dua',
    title: 'Supplication is Worship',
    arabic: 'الدُّعَاءُ هُوَ الْعِبَادَةُ',
    urduRoman: 'Dua hi asal ibadat hai.',
    english: 'Supplication (Dua) is the essence of worship.',
    reference: "Jami' at-Tirmidhi 3372 · Abu Dawud 1479",
  },
  {
    id: 'charity-smile',
    topic: 'Charity',
    title: 'A Warm Smile is Charity',
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    urduRoman: 'Apne bhai ke samne muskurana bhi tumhare liye sadqa hai.',
    english: 'Your smiling in the face of your brother is an act of charity for you.',
    reference: "Jami' at-Tirmidhi 1956",
  },
  {
    id: 'charity-never-decreases',
    topic: 'Charity',
    title: 'Charity Never Decreases Wealth',
    arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ',
    urduRoman: 'Sadqa dene se maal mein kabhi kami nahi aati.',
    english: 'Charity never diminishes wealth.',
    reference: 'Sahih Muslim 2588',
  },
];

export function formatHadeesForShare(entry: HadeesEntry): string {
  return `${entry.title}\n\n${entry.arabic}\n\n${entry.urduRoman}\n\n"${entry.english}"\n(${entry.reference}) — Shared via Jannat Ka Safar`;
}
