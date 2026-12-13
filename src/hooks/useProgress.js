import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'dsa_lab_completed_assignments';

export function useProgress() {
  const [completedIds, setCompletedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const toggleCompleted = useCallback((id) => {
    const numId = Number(id);
    setCompletedIds((prev) =>
      prev.includes(numId) ? prev.filter((item) => item !== numId) : [...prev, numId]
    );
  }, []);

  const isCompleted = useCallback(
    (id) => completedIds.includes(Number(id)),
    [completedIds]
  );

  const resetProgress = useCallback(() => {
    setCompletedIds([]);
  }, []);

  return { completedIds, toggleCompleted, isCompleted, resetProgress };
}
