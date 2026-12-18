import { QURAN_SURAH_INDEX } from './surahIndex';

export type ReciterId =
  | 'ar.alafasy'
  | 'ar.abdulbasitmurattal'
  | 'ar.husary'
  | 'ar.mahermuaiqly';

export interface ReciterOption {
  id: ReciterId;
  name: string;
  bitrate: number;
}

export const QURAN_RECITERS: ReciterOption[] = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', bitrate: 128 },
  { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit (Murattal)', bitrate: 192 },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', bitrate: 128 },
  { id: 'ar.mahermuaiqly', name: 'Maher Al-Muaiqly', bitrate: 128 },
];

export function findReciterById(id: string): ReciterOption {
  return QURAN_RECITERS.find((r) => r.id === id) ?? QURAN_RECITERS[0];
}

export function getGlobalAyahNumber(surahNumber: number, ayahNumber: number): number {
  let offset = 0;
  for (const surah of QURAN_SURAH_INDEX) {
    if (surah.number >= surahNumber) break;
    offset += surah.ayahCount;
  }
  return offset + ayahNumber;
}

export function buildAyahAudioUrl(reciterId: ReciterId, globalAyahNumber: number): string {
  const reciter = findReciterById(reciterId);
  return `https://cdn.islamic.network/quran/audio/${reciter.bitrate}/${reciter.id}/${globalAyahNumber}.mp3`;
}
