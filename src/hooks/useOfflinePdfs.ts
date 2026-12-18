import { useCallback, useEffect, useState } from 'react';

const OFFLINE_PDFS_KEY = 'jannat_ka_safar_offline_pdfs_v1';
const PDF_CACHE_NAME = 'jks-offline-pdfs-v1';

function loadSavedPdfIds(): string[] {
  try {
    const raw = window.localStorage.getItem(OFFLINE_PDFS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function useOfflinePdfs(isOnline: boolean) {
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedPdfIds);
  const [busyBookId, setBusyBookId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(OFFLINE_PDFS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const isPdfSaved = useCallback(
    (bookId: string) => savedIds.includes(bookId),
    [savedIds],
  );

  const savePdfOffline = useCallback(
    async (bookId: string, pdfUrl: string): Promise<boolean> => {
      setPdfError(null);
      if (!isOnline) {
        setPdfError('Offline — connect to internet to download and save this PDF.');
        return false;
      }

      setBusyBookId(bookId);
      try {
        const res = await fetch(pdfUrl, { cache: 'no-store' });
        if (!res.ok) {
          throw new Error('Download failed');
        }
        if ('caches' in window) {
          const cache = await window.caches.open(PDF_CACHE_NAME);
          await cache.put(pdfUrl, res.clone());
        }
        setSavedIds((prev) => (prev.includes(bookId) ? prev : [...prev, bookId]));
        return true;
      } catch {
        setPdfError('Unable to download this PDF right now. Check your internet connection.');
        return false;
      } finally {
        setBusyBookId(null);
      }
    },
    [isOnline],
  );

  const removeOfflinePdf = useCallback(async (bookId: string, pdfUrl: string) => {
    setPdfError(null);
    try {
      if ('caches' in window) {
        const cache = await window.caches.open(PDF_CACHE_NAME);
        await cache.delete(pdfUrl);
      }
    } catch {
      // Ignore cache delete issues
    }
    setSavedIds((prev) => prev.filter((id) => id !== bookId));
  }, []);

  const openPdfBlobUrl = useCallback(
    async (bookId: string, pdfUrl: string): Promise<string | null> => {
      setPdfError(null);
      setBusyBookId(bookId);
      try {
        if ('caches' in window) {
          const cache = await window.caches.open(PDF_CACHE_NAME);
          const cachedResponse = await cache.match(pdfUrl);
          if (cachedResponse) {
            const blob = await cachedResponse.blob();
            return URL.createObjectURL(blob);
          }
        }

        if (!isOnline) {
          setPdfError('Offline — this PDF has not been saved for offline reading yet.');
          return null;
        }

        const res = await fetch(pdfUrl);
        if (!res.ok) {
          throw new Error('Failed to load PDF');
        }
        const blob = await res.blob();
        return URL.createObjectURL(blob);
      } catch {
        setPdfError('Could not open this PDF. Please check your connection or save it while online.');
        return null;
      } finally {
        setBusyBookId(null);
      }
    },
    [isOnline],
  );

  const clearAllOfflinePdfs = useCallback(async () => {
    try {
      if ('caches' in window) {
        await window.caches.delete(PDF_CACHE_NAME);
      }
    } catch {
      // Ignore
    }
    setSavedIds([]);
  }, []);

  return {
    savedIds,
    busyBookId,
    pdfError,
    clearPdfError: () => setPdfError(null),
    isPdfSaved,
    savePdfOffline,
    removeOfflinePdf,
    openPdfBlobUrl,
    clearAllOfflinePdfs,
  };
}
