'use client';

import { useState, useEffect, useCallback } from 'react';
import { loadProgress, saveProgress } from '@/lib/progress';
import { Icon } from '@/components/ui/Icon';

interface ProgressCheckboxProps {
  pagePath: string;
}

type CheckboxState = 'unchecked' | 'checked' | 'saved';

export function ProgressCheckbox({ pagePath }: ProgressCheckboxProps) {
  const [state, setState] = useState<CheckboxState>('unchecked');

  useEffect(() => {
    const progress = loadProgress();
    if (progress[pagePath]?.completed) {
      setState('checked');
    }
  }, [pagePath]);

  const handleToggle = useCallback(() => {
    const newCompleted = state !== 'checked';
    saveProgress(pagePath, newCompleted);
    setState('saved');

    // Notify Sidebar
    window.dispatchEvent(
      new CustomEvent('progress-changed', {
        detail: { pagePath, completed: newCompleted },
      })
    );

    // Flash "Сохранено" then settle
    setTimeout(
      () => setState(newCompleted ? 'checked' : 'unchecked'),
      1500
    );
  }, [pagePath, state]);

  const label = {
    checked: 'Тема пройдена',
    unchecked: 'Отметить как пройденное',
    saved: '✓ Сохранено',
  }[state];

  return (
    <div className="mt-12 pt-6 border-t border-[#343A46]">
      <button
        onClick={handleToggle}
        className="flex items-center gap-3 text-sm text-[#999DA5] hover:text-[#F5F6F7] transition-colors cursor-pointer"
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
        </span>
        <span>{label}</span>
      </button>
    </div>
  );
}
