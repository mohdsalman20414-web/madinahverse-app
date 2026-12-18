import { useCallback, useEffect, useState } from 'react';
import type { QuranParaMeta } from '../data/paraIndex';
import {
  QURAN_SURAH_INDEX,
  type QuranAyah,
  type QuranSurahContent,
  type QuranSurahMeta,
  findSurahMetaByNumber,
} from '../data/surahIndex';

const SURAH_CACHE = new Map<number, QuranSurahContent>();

interface AlQuranCloudEditionResponse {
  code: number;
  data: Array<{
    number: number;
    ayahs: Array<{ numberInSurah: number; text: string }>;
  }>;
}

async function fetchSurahFromPublicApi(
  surahNumber: number,
  signal?: AbortSignal,
): Promise<QuranSurahContent> {
  const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,en.transliteration,en.sahih`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    throw new Error(`API error (${res.status}) loading Surah ${surahNumber}`);
  }
  const payload = (await res.json()) as AlQuranCloudEditionResponse;
  if (payload.code !== 200 || !Array.isArray(payload.data) || payload.data.length < 3) {
    throw new Error(`Invalid Quran API response for Surah ${surahNumber}`);
  }

  const [arEdition, trEdition, enEdition] = payload.data;
  const bismillah = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

  const ayahs: QuranAyah[] = arEdition.ayahs.map((ayah, idx) => {
    let arabic = ayah.text.replace(/^\uFEFF/, '').trim();
    if (surahNumber !== 1 && surahNumber !== 9 && idx === 0 && arabic.startsWith(bismillah)) {
      arabic = arabic.slice(bismillah.length).trim();
    }
    const rawTranslit = trEdition.ayahs[idx]?.text ?? '';
    const rawTranslation = enEdition.ayahs[idx]?.text ?? '';
    return {
      number: ayah.numberInSurah,
      arabic,
      transliteration: rawTranslit.replace(/<[^>]+>/g, '').replace(/^\uFEFF/, '').trim(),
      translation: rawTranslation.replace(/^\uFEFF/, '').trim(),
    };
  });

  return { number: surahNumber, ayahs };
}

export async function loadSurahContent(
  surahNumber: number,
  signal?: AbortSignal,
): Promise<QuranSurahContent> {
  const cached = SURAH_CACHE.get(surahNumber);
  if (cached) return cached;

  try {
    const localRes = await fetch(`/quran/${surahNumber}.json`, { signal });
    if (localRes.ok) {
      const data = (await localRes.json()) as QuranSurahContent;
      if (data && Array.isArray(data.ayahs) && data.ayahs.length > 0) {
        SURAH_CACHE.set(surahNumber, data);
        return data;
      }
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
  }

  const apiData = await fetchSurahFromPublicApi(surahNumber, signal);
  SURAH_CACHE.set(surahNumber, apiData);
  return apiData;
}

export function useSurahContent(surahNumber: number | null) {
  const [content, setContent] = useState<QuranSurahContent | null>(() =>
    surahNumber !== null ? SURAH_CACHE.get(surahNumber) ?? null : null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const retry = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (surahNumber === null) {
      setContent(null);
      setLoading(false);
      setError(null);
      return;
    }

    const cached = SURAH_CACHE.get(surahNumber);
    if (cached) {
      setContent(cached);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    loadSurahContent(surahNumber, controller.signal)
      .then((data) => {
        setContent(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError('Could not load verses. Please check your connection and try again.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [surahNumber, reloadTick]);

  return { content, loading, error, retry };
}

export interface ParaSurahSection {
  surah: QuranSurahMeta;
  ayahs: QuranAyah[];
}

export function useParaContent(para: QuranParaMeta | null) {
  const [sections, setSections] = useState<ParaSurahSection[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const retry = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!para) {
      setSections([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const surahNumbers = QURAN_SURAH_INDEX.filter(
      (s) => s.number >= para.startSurah && s.number <= para.endSurah,
    ).map((s) => s.number);

    Promise.all(surahNumbers.map((num) => loadSurahContent(num, controller.signal)))
      .then((loadedSurahs) => {
        const builtSections: ParaSurahSection[] = [];

        for (const surahContent of loadedSurahs) {
          const meta = findSurahMetaByNumber(surahContent.number);
          if (!meta) continue;

          const minAyah = surahContent.number === para.startSurah ? para.startAyah : 1;
          const maxAyah =
            surahContent.number === para.endSurah ? para.endAyah : meta.ayahCount;

          const slicedAyahs = surahContent.ayahs.filter(
            (a) => a.number >= minAyah && a.number <= maxAyah,
          );

          builtSections.push({ surah: meta, ayahs: slicedAyahs });
        }

        setSections(builtSections);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError('Could not load Para verses. Please check your connection and try again.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [para, reloadTick]);

  return { sections, loading, error, retry };
}
