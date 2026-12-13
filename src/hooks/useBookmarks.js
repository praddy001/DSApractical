import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'dsa_lab_bookmarked_assignments';

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarkedIds]);

  const toggleBookmark = useCallback((id) => {
    const numId = Number(id);
    setBookmarkedIds((prev) =>
      prev.includes(numId) ? prev.filter((item) => item !== numId) : [...prev, numId]
    );
  }, []);

  const isBookmarked = useCallback(
    (id) => bookmarkedIds.includes(Number(id)),
    [bookmarkedIds]
  );

  return { bookmarkedIds, toggleBookmark, isBookmarked };
}
