import { ProgressMap, ProgressEntry } from '@/types';

const STORAGE_KEY = 'react-docs-progress';

/**
 * Load progress from localStorage.
 * Returns empty map on server or if nothing stored.
 */
export function loadProgress(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

/**
 * Save progress for a page to localStorage.
 * Returns immediately — no network requests.
 */
export function saveProgress(pagePath: string, completed: boolean): ProgressEntry {
  const entry: ProgressEntry = {
    completed,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const progress: ProgressMap = stored ? JSON.parse(stored) : {};
      progress[pagePath] = entry;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      /* ignore quota / private browsing errors */
    }
  }

  return entry;
}
