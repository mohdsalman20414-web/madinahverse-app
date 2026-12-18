export type AzanSourceId = 'makkah-azan' | 'madinah-azan' | 'classic-azan';

export interface AzanSource {
  id: AzanSourceId;
  label: string;
  subtitle: string;
  primaryUrl: string;
  fallbackUrl: string;
}

export const AZAN_SOURCES: AzanSource[] = [
  {
    id: 'makkah-azan',
    label: 'Makkah Azan (Masjid al-Haram)',
    subtitle: 'Original Masjid al-Haram recording with fallback stream',
    primaryUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
    fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
  },
  {
    id: 'madinah-azan',
    label: 'Madinah Azan (Al-Masjid an-Nabawi)',
    subtitle: 'Original Masjid an-Nabawi recording with fallback stream',
    primaryUrl: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
    fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
  },
  {
    id: 'classic-azan',
    label: 'Classic Muezzin Azan',
    subtitle: 'Original traditional Muezzin recording with fallback stream',
    primaryUrl: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
    fallbackUrl: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
  },
];

export function findAzanSourceById(id: string): AzanSource {
  return AZAN_SOURCES.find((source) => source.id === id) ?? AZAN_SOURCES[0];
}
