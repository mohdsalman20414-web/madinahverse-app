import { useCallback, useEffect, useState } from 'react';
import { HADEES_COLLECTION } from '../data/hadeesCollection';

const HADEES_BOOKMARKS_KEY = 'jannat_ka_safar_hadees_bookmarks_v1';

function loadSavedHadeesIds(): string[] {
  try {
    const raw = window.localStorage.getItem(HADEES_BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(HADEES_COLLECTION.map((h) => h.id));
    return parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id));
  } catch {
    return [];
  }
}

export function useHadeesBookmarks() {
  const [savedIds, setSavedIds] = useState<string[]>(loadSavedHadeesIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(HADEES_BOOKMARKS_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  const toggleBookmark = useCallback((hadeesId: string) => {
    setSavedIds((prev) =>
      prev.includes(hadeesId) ? prev.filter((id) => id !== hadeesId) : [hadeesId, ...prev],
    );
  }, []);

  const isBookmarked = useCallback(
    (hadeesId: string) => savedIds.includes(hadeesId),
    [savedIds],
  );

  const clearAll = useCallback(() => {
    setSavedIds([]);
  }, []);

  return {
    savedIds,
    savedCount: savedIds.length,
    toggleBookmark,
    isBookmarked,
    clearAll,
  };
}
