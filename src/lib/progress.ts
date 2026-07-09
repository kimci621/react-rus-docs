import { ProgressMap, ProgressEntry } from '@/types';

const PROGRESS_URL = '/progress.json';

export async function loadProgress(): Promise<ProgressMap> {
  try {
    const res = await fetch(PROGRESS_URL, { cache: 'no-store' });
    if (!res.ok) return {};
    return await res.json();
  } catch {
    return {};
  }
}

export async function saveProgress(pagePath: string, completed: boolean): Promise<void> {
  const entry: ProgressEntry = {
    completed,
    timestamp: new Date().toISOString(),
  };

  await fetch('/api/progress', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pagePath, entry }),
  });

  // LocalStorage backup
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem('react-docs-progress');
      const progress = stored ? JSON.parse(stored) : {};
      progress[pagePath] = entry;
      localStorage.setItem('react-docs-progress', JSON.stringify(progress));
    } catch {
      /* ignore quota errors */
    }
  }
}

export function loadProgressFromLocalStorage(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem('react-docs-progress');
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}
