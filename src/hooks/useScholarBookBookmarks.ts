import { useCallback, useState } from 'react';

const STORAGE_KEY = 'jannat_ka_safar_scholar_book_bookmarks_v1';

function loadSavedBookIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string');
  } catch {
    return [];
  }
}

export function useScholarBookBookmarks() {
  const [bookmarkedBookIds, setBookmarkedBookIds] = useState<string[]>(loadSavedBookIds);

  const isBookBookmarked = useCallback(
    (bookId: string) => bookmarkedBookIds.includes(bookId),
    [bookmarkedBookIds],
  );

  const toggleBookBookmark = useCallback((bookId: string) => {
    setBookmarkedBookIds((prev) => {
      const next = prev.includes(bookId)
        ? prev.filter((id) => id !== bookId)
        : [bookId, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setBookmarkedBookIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {
    bookmarkedBookIds,
    isBookBookmarked,
    toggleBookBookmark,
    clearAll,
  };
}
