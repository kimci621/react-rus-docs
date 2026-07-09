'use client';

import { useState, useEffect, useCallback } from 'react';
import { saveProgress, loadProgressFromLocalStorage, loadProgress } from '@/lib/progress';
import { Icon } from '@/components/ui/Icon';

interface ProgressCheckboxProps {
  pagePath: string;
}

type CheckboxState = 'unchecked' | 'checked' | 'saving' | 'saved';

export function ProgressCheckbox({ pagePath }: ProgressCheckboxProps) {
  const [state, setState] = useState<CheckboxState>('unchecked');

  useEffect(() => {
    const local = loadProgressFromLocalStorage();
    loadProgress()
      .then((server) => {
        const merged = { ...local, ...server };
        if (merged[pagePath]?.completed) {
          setState('checked');
        }
      })
      .catch(() => {
        if (local[pagePath]?.completed) {
          setState('checked');
        }
      });
  }, [pagePath]);

  const handleToggle = useCallback(async () => {
    const newCompleted = state !== 'checked';
    setState('saving');
    try {
      await saveProgress(pagePath, newCompleted);
      setState('saved');
      // Notify Sidebar
      window.dispatchEvent(
        new CustomEvent('progress-changed', {
          detail: { pagePath, completed: newCompleted },
        })
      );
      setTimeout(
        () => setState(newCompleted ? 'checked' : 'unchecked'),
        2000
      );
    } catch {
      setState(state); // revert on error
    }
  }, [pagePath, state]);

  const label = {
    checked: 'Тема пройдена',
    unchecked: 'Отметить как пройденное',
    saving: 'Сохранение...',
    saved: '✓ Сохранено',
  }[state];

  return (
    <div className="mt-12 pt-6 border-t border-[#343A46]">
      <button
        onClick={handleToggle}
        disabled={state === 'saving'}
        className="flex items-center gap-3 text-sm text-[#999DA5] hover:text-[#F5F6F7] transition-colors disabled:opacity-50 cursor-pointer"
      >
        <span
          className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
            state === 'checked' || state === 'saved'
              ? 'bg-[#4CAF50] border-[#4CAF50]'
              : 'border-[#343A46]'
          }`}
        >
          {(state === 'checked' || state === 'saved') && (
            <Icon name="check" size={12} className="text-[#1B1B1F]" />
          )}
          {state === 'saving' && (
            <svg
              className="animate-spin w-3 h-3 text-[#58C4DC]"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="50"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
        <span>{label}</span>
      </button>
    </div>
  );
}
