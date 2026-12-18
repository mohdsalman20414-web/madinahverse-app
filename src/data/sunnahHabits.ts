export interface SunnahHabit {
  id: string;
  title: string;
  detail: string;
}

export const SUNNAH_HABITS: SunnahHabit[] = [
  {
    id: 'smile',
    title: 'Smile warmly at others',
    detail: 'Smiling in the face of your brother or sister is charity.',
  },
  {
    id: 'salam',
    title: 'Give Salam first',
    detail: 'Greet family and community with As-salamu alaykum.',
  },
  {
    id: 'bismillah',
    title: 'Begin with Bismillah',
    detail: 'Say Bismillah before eating, drinking, and starting tasks.',
  },
  {
    id: 'help',
    title: 'Help someone today',
    detail: 'Offer kindness, a listening ear, or practical assistance.',
  },
  {
    id: 'adhkar',
    title: 'Morning & evening Adhkar',
    detail: 'Remember Allah briefly at dawn and before sunset.',
  },
  {
    id: 'surah-mulk',
    title: 'Recite Surah Al-Mulk before sleep',
    detail: 'Nightly protection and reflection before resting.',
  },
  {
    id: 'dua-parents',
    title: 'Make Dua for parents & Ummah',
    detail: 'Ask Allah for mercy, health, and guidance for loved ones.',
  },
];
