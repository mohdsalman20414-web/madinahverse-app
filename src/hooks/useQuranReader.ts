import { useCallback, useEffect, useState } from 'react';
import { findSurahMetaByNumber } from '../data/surahIndex';

const QURAN_STORAGE_KEY = 'jannat_ka_safar_quran_v1';

export interface QuranLastRead {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
}

export interface QuranBookmark {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
}

interface QuranReaderState {
  lastRead: QuranLastRead | null;
  bookmarks: QuranBookmark[];
  showTransliteration: boolean;
  showTranslation: boolean;
  arabicScale: 'md' | 'lg';
}

const DEFAULT_STATE: QuranReaderState = {
  lastRead: null,
  bookmarks: [],
  showTransliteration: true,
  showTranslation: true,
  arabicScale: 'md',
};

function sanitizeBookmark(item: unknown): QuranBookmark | null {
  if (!item || typeof item !== 'object') return null;
  const candidate = item as Partial<QuranBookmark>;
  if (typeof candidate.surahNumber !== 'number' || typeof candidate.ayahNumber !== 'number') {
    return null;
  }
  const surah = findSurahMetaByNumber(candidate.surahNumber);
  if (!surah) return null;
  const ayah = Math.max(1, Math.min(surah.ayahCount, Math.floor(candidate.ayahNumber)));
  return {
    surahNumber: surah.number,
    ayahNumber: ayah,
    surahName: surah.name,
  };
}

function loadQuranState(): QuranReaderState {
  try {
    const raw = window.localStorage.getItem(QURAN_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;

    const parsed = JSON.parse(raw) as Partial<QuranReaderState>;
    const lastRead = sanitizeBookmark(parsed.lastRead);
    const bookmarks = Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks.map(sanitizeBookmark).filter((b): b is QuranBookmark => b !== null)
      : [];

    return {
      lastRead,
      bookmarks,
      showTransliteration:
        typeof parsed.showTransliteration === 'boolean' ? parsed.showTransliteration : true,
      showTranslation:
        typeof parsed.showTranslation === 'boolean' ? parsed.showTranslation : true,
      arabicScale: parsed.arabicScale === 'lg' ? 'lg' : 'md',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useQuranReader() {
  const [state, setState] = useState<QuranReaderState>(loadQuranState);

  useEffect(() => {
    try {
      window.localStorage.setItem(QURAN_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const markLastRead = useCallback((surahNumber: number, ayahNumber: number) => {
    const surah = findSurahMetaByNumber(surahNumber);
    if (!surah) return;
    const safeAyah = Math.max(1, Math.min(surah.ayahCount, ayahNumber));
    setState((prev) => ({
      ...prev,
      lastRead: {
        surahNumber: surah.number,
        ayahNumber: safeAyah,
        surahName: surah.name,
      },
    }));
  }, []);

  const toggleBookmark = useCallback((surahNumber: number, ayahNumber: number) => {
    const surah = findSurahMetaByNumber(surahNumber);
    if (!surah) return;
    setState((prev) => {
      const exists = prev.bookmarks.some(
        (b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber,
      );
      const nextBookmarks = exists
        ? prev.bookmarks.filter(
            (b) => !(b.surahNumber === surahNumber && b.ayahNumber === ayahNumber),
          )
        : [
            { surahNumber: surah.number, ayahNumber, surahName: surah.name },
            ...prev.bookmarks,
          ];
      return {
        ...prev,
        bookmarks: nextBookmarks,
      };
    });
  }, []);

  const isBookmarked = useCallback(
    (surahNumber: number, ayahNumber: number) =>
      state.bookmarks.some(
        (b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber,
      ),
    [state.bookmarks],
  );

  const toggleTransliteration = useCallback(() => {
    setState((prev) => ({
      ...prev,
      showTransliteration: !prev.showTransliteration,
    }));
  }, []);

  const toggleTranslation = useCallback(() => {
    setState((prev) => ({
      ...prev,
      showTranslation: !prev.showTranslation,
    }));
  }, []);

  const toggleArabicScale = useCallback(() => {
    setState((prev) => ({
      ...prev,
      arabicScale: prev.arabicScale === 'md' ? 'lg' : 'md',
    }));
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
    lastRead: state.lastRead,
    bookmarks: state.bookmarks,
    showTransliteration: state.showTransliteration,
    showTranslation: state.showTranslation,
    arabicScale: state.arabicScale,
    markLastRead,
    toggleBookmark,
    isBookmarked,
    toggleTransliteration,
    toggleTranslation,
    toggleArabicScale,
    resetAll,
  };
}
