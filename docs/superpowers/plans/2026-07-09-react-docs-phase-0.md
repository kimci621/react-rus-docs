# Phase 0: Инфраструктура и дизайн-система — План реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Создать проект Next.js с полной дизайн-системой, Layout, контентными компонентами и механикой прогресса для будущих MDX-страниц.

**Architecture:** Next.js 14 App Router + TypeScript strict + Tailwind CSS v4. Контент хранится в MDX-файлах `src/content/`, рендерится через динамический роут `learn/[section]/[slug]`. Прогресс в `/public/progress.json`.

**Tech Stack:** Next.js 14, React 19, TypeScript, Tailwind CSS, @codesandbox/sandpack-react, next-mdx-remote (или @next/mdx), react-markdown (для финального проекта)

---

### Task 0: Создание проекта Next.js

**Files:**
- Create: весь проект через `create-next-app`

- [ ] **Шаг 1: Создать Next.js проект**

```bash
cd /Users/a.latipov/Projects/react-docs
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias --use-npm
```

Expected: проект создан, `npm run dev` запускается.

- [ ] **Шаг 2: Установить дополнительные зависимости**

```bash
npm install @codesandbox/sandpack-react next-mdx-remote
```

Expected: пакеты установлены без ошибок.

- [ ] **Шаг 3: Проверить сборку**

```bash
npm run build
```

Expected: build successful.

- [ ] **Шаг 4: Инициализировать git и сделать коммит**

```bash
git init
git add -A
git commit -m "chore: scaffold Next.js project with TypeScript and Tailwind"
```

---

### Task 1: Дизайн-токены и глобальные стили

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Шаг 1: Заменить содержимое globals.css на дизайн-токены**

```css
@import "tailwindcss";

@theme {
  --color-bg-page: #1B1B1F;
  --color-bg-content: #232326;
  --color-bg-card: #2B2B30;
  --color-bg-code: #161618;
  --color-text-primary: #F5F6F7;
  --color-text-secondary: #999DA5;
  --color-text-link: #58C4DC;
  --color-accent: #58C4DC;
  --color-accent-hover: #73D2E6;
  --color-accent-dark: #149ECA;
  --color-border: #343A46;
  --color-border-hover: #444C58;
  --color-success: #4CAF50;
  --color-error: #EF5350;
  --color-warning: #FFA726;
  --font-sans: 'Optimistic Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'Source Code Pro', 'Fira Code', monospace;
}

/* Base styles */
html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--color-bg-page);
  color: var(--color-text-primary);
  font-family: var(--font-sans);
  font-size: 1rem;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--color-bg-page);
}
::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-border-hover);
}

/* Focus visible */
*:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* Code blocks default */
pre {
  background-color: var(--color-bg-code);
  border-radius: var(--radius-md);
  padding: 1rem;
  overflow-x: auto;
}

code {
  font-family: var(--font-mono);
  font-size: 0.9em;
}

:not(pre) > code {
  background-color: var(--color-bg-card);
  padding: 0.15em 0.4em;
  border-radius: 4px;
}
```

- [ ] **Шаг 2: Проверить, что `npm run dev` работает и стили применяются**

```bash
npm run dev
# Открыть http://localhost:3000 — фон должен быть тёмным (#1B1B1F)
```

- [ ] **Шаг 3: Коммит**

```bash
git add -A
git commit -m "feat: add design tokens and global styles"
```

---

### Task 2: Типы и метаданные

**Files:**
- Create: `src/types/index.ts`
- Create: `src/lib/sections.ts`
- Create: `src/lib/progress.ts`

- [ ] **Шаг 1: Создать типы**

`src/types/index.ts`:
```typescript
export interface PageMeta {
  title: string;
  section: string;
  order: number;
  prev: string | null;
  next: string | null;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EdgeCase {
  title: string;
  problem: string;
  code: string;
  explanation: string;
  fix: string;
}

export interface SectionMeta {
  slug: string;
  title: string;
  pages: PageMeta[];
}

export interface ProgressEntry {
  completed: boolean;
  timestamp: string;
}

export type ProgressMap = Record<string, ProgressEntry>;
```

- [ ] **Шаг 2: Создать метаданные секций и страниц**

`src/lib/sections.ts`:
```typescript
import { SectionMeta } from '@/types';

export const sections: SectionMeta[] = [
  {
    slug: 'get-started',
    title: 'GET STARTED',
    pages: [
      { title: 'Быстрый старт', section: 'get-started', order: 1, prev: null, next: 'installation' },
      { title: 'Установка', section: 'get-started', order: 2, prev: 'quick-start', next: 'editor-setup' },
      { title: 'Настройка редактора', section: 'get-started', order: 3, prev: 'installation', next: 'react-devtools' },
      { title: 'React Developer Tools', section: 'get-started', order: 4, prev: 'editor-setup', next: null },
    ],
  },
  {
    slug: 'describing-the-ui',
    title: 'DESCRIBING THE UI',
    pages: [
      { title: 'Твой первый компонент', section: 'describing-the-ui', order: 1, prev: null, next: 'importing-exporting' },
      { title: 'Импорт и экспорт компонентов', section: 'describing-the-ui', order: 2, prev: 'your-first-component', next: 'writing-markup-with-jsx' },
      { title: 'Разметка с JSX', section: 'describing-the-ui', order: 3, prev: 'importing-exporting', next: 'javascript-in-jsx' },
      { title: 'JavaScript в JSX с фигурными скобками', section: 'describing-the-ui', order: 4, prev: 'writing-markup-with-jsx', next: 'passing-props' },
      { title: 'Передача пропсов в компонент', section: 'describing-the-ui', order: 5, prev: 'javascript-in-jsx', next: 'conditional-rendering' },
      { title: 'Условный рендеринг', section: 'describing-the-ui', order: 6, prev: 'passing-props', next: 'rendering-lists' },
      { title: 'Рендеринг списков', section: 'describing-the-ui', order: 7, prev: 'conditional-rendering', next: 'keeping-components-pure' },
      { title: 'Чистота компонентов', section: 'describing-the-ui', order: 8, prev: 'rendering-lists', next: 'your-ui-as-a-tree' },
      { title: 'UI как дерево', section: 'describing-the-ui', order: 9, prev: 'keeping-components-pure', next: null },
    ],
  },
  {
    slug: 'adding-interactivity',
    title: 'ADDING INTERACTIVITY',
    pages: [
      { title: 'Обработка событий', section: 'adding-interactivity', order: 1, prev: null, next: 'state-a-components-memory' },
      { title: 'State: память компонента', section: 'adding-interactivity', order: 2, prev: 'responding-to-events', next: 'render-and-commit' },
      { title: 'Рендер и коммит', section: 'adding-interactivity', order: 3, prev: 'state-a-components-memory', next: 'state-as-a-snapshot' },
      { title: 'State как снимок', section: 'adding-interactivity', order: 4, prev: 'render-and-commit', next: 'queueing-state-updates' },
      { title: 'Очередь обновлений state', section: 'adding-interactivity', order: 5, prev: 'state-as-a-snapshot', next: 'updating-objects-in-state' },
      { title: 'Обновление объектов в state', section: 'adding-interactivity', order: 6, prev: 'queueing-state-updates', next: 'updating-arrays-in-state' },
      { title: 'Обновление массивов в state', section: 'adding-interactivity', order: 7, prev: 'updating-objects-in-state', next: null },
    ],
  },
  {
    slug: 'managing-state',
    title: 'MANAGING STATE',
    pages: [
      { title: 'Реакция на ввод через state', section: 'managing-state', order: 1, prev: null, next: 'choosing-the-state-structure' },
      { title: 'Выбор структуры state', section: 'managing-state', order: 2, prev: 'reacting-to-input-with-state', next: 'sharing-state-between-components' },
      { title: 'Разделение state между компонентами', section: 'managing-state', order: 3, prev: 'choosing-the-state-structure', next: 'preserving-and-resetting-state' },
      { title: 'Сохранение и сброс state', section: 'managing-state', order: 4, prev: 'sharing-state-between-components', next: 'extracting-state-logic-into-a-reducer' },
      { title: 'Вынос логики state в reducer', section: 'managing-state', order: 5, prev: 'preserving-and-resetting-state', next: 'passing-data-deeply-with-context' },
      { title: 'Передача данных через Context', section: 'managing-state', order: 6, prev: 'extracting-state-logic-into-a-reducer', next: 'scaling-up-with-reducer-and-context' },
      { title: 'Масштабирование с Reducer и Context', section: 'managing-state', order: 7, prev: 'passing-data-deeply-with-context', next: null },
    ],
  },
  {
    slug: 'escape-hatches',
    title: 'ESCAPE HATCHES',
    pages: [
      { title: 'Ссылки на значения через refs', section: 'escape-hatches', order: 1, prev: null, next: 'manipulating-the-dom-with-refs' },
      { title: 'Манипуляции с DOM через refs', section: 'escape-hatches', order: 2, prev: 'referencing-values-with-refs', next: 'synchronizing-with-effects' },
      { title: 'Синхронизация с Effects', section: 'escape-hatches', order: 3, prev: 'manipulating-the-dom-with-refs', next: 'you-might-not-need-an-effect' },
      { title: 'Возможно, Effect не нужен', section: 'escape-hatches', order: 4, prev: 'synchronizing-with-effects', next: 'lifecycle-of-reactive-effects' },
      { title: 'Жизненный цикл реактивных Effects', section: 'escape-hatches', order: 5, prev: 'you-might-not-need-an-effect', next: 'separating-events-from-effects' },
      { title: 'Отделение событий от Effects', section: 'escape-hatches', order: 6, prev: 'lifecycle-of-reactive-effects', next: 'removing-effect-dependencies' },
      { title: 'Удаление зависимостей Effect', section: 'escape-hatches', order: 7, prev: 'separating-events-from-effects', next: 'reusing-logic-with-custom-hooks' },
      { title: 'Переиспользование логики с Custom Hooks', section: 'escape-hatches', order: 8, prev: 'removing-effect-dependencies', next: null },
    ],
  },
];

export function getPageMeta(section: string, slug: string): PageMeta | undefined {
  const sec = sections.find(s => s.slug === section);
  return sec?.pages.find(p => {
    // Convert title to slug: "Быстрый старт" -> "quick-start"
    // But we use the MDX filename, which follows react.dev URL convention
    return true; // We'll match by filename, not title
  });
}

export function getAllPageSlugs(): { section: string; slug: string }[] {
  const slugs: { section: string; slug: string }[] = [];
  for (const section of sections) {
    for (const page of section.pages) {
      // Generate slug from prev/next relationships
      // We'll collect all unique slugs from prev/next values
    }
  }
  return slugs;
}
```

Wait — the slugs need more thought. Better approach: store slug alongside title.

Update `sections.ts` to include slugs:

```typescript
export interface SectionPage {
  slug: string;
  title: string;
  section: string;
  order: number;
  prev: string | null;
  next: string | null;
}

// Pages now have explicit slugs:
// { slug: 'quick-start', title: 'Быстрый старт', section: 'get-started', order: 1, prev: null, next: 'installation' },
```

- [ ] **Шаг 3: Создать библиотеку прогресса**

`src/lib/progress.ts`:
```typescript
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
    } catch { /* ignore */ }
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
```

- [ ] **Шаг 4: Создать API-роут для прогресса**

`src/app/api/progress/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const PROGRESS_FILE = path.join(process.cwd(), 'public', 'progress.json');

function readProgress(): Record<string, unknown> {
  try {
    if (fs.existsSync(PROGRESS_FILE)) {
      return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf-8'));
    }
  } catch { /* ignore */ }
  return {};
}

function writeProgress(data: Record<string, unknown>): void {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

export async function POST(request: NextRequest) {
  try {
    const { pagePath, entry } = await request.json();
    const progress = readProgress();
    progress[pagePath] = entry;
    writeProgress(progress);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
```

- [ ] **Шаг 5: Создать пустой progress.json**

`public/progress.json`:
```json
{}
```

- [ ] **Шаг 6: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add types, section metadata, and progress tracking"
```

---

### Task 3: UI-примитивы

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/Badge.tsx`
- Create: `src/components/ui/Icon.tsx`

- [ ] **Шаг 1: Создать Button**

`src/components/ui/Button.tsx`:
```tsx
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#58C4DC] disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[#58C4DC] text-[#1B1B1F] hover:bg-[#73D2E6] active:bg-[#149ECA]',
    secondary: 'bg-[#2B2B30] text-[#F5F6F7] border border-[#343A46] hover:border-[#444C58] hover:bg-[#343A46]',
    ghost: 'text-[#999DA5] hover:text-[#F5F6F7] hover:bg-[#2B2B30]',
  };

  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 text-base',
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

- [ ] **Шаг 2: Создать Card**

`src/components/ui/Card.tsx`:
```tsx
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-[#2B2B30] rounded-lg border border-[#343A46] p-6 ${className}`}>
      {children}
    </div>
  );
}
```

- [ ] **Шаг 3: Создать Badge**

`src/components/ui/Badge.tsx`:
```tsx
import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'info', children, className = '' }: BadgeProps) {
  const variants = {
    success: 'bg-[#4CAF50]/20 text-[#4CAF50] border-[#4CAF50]/30',
    error: 'bg-[#EF5350]/20 text-[#EF5350] border-[#EF5350]/30',
    warning: 'bg-[#FFA726]/20 text-[#FFA726] border-[#FFA726]/30',
    info: 'bg-[#58C4DC]/20 text-[#58C4DC] border-[#58C4DC]/30',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
```

- [ ] **Шаг 4: Создать иконки (минимальный набор через SVG)**

`src/components/ui/Icon.tsx`:
```tsx
interface IconProps {
  name: 'check' | 'circle' | 'chevron-right' | 'chevron-down' | 'arrow-left' | 'arrow-right' | 'reset' | 'bug' | 'lightbulb';
  size?: number;
  className?: string;
}

const icons: Record<string, string> = {
  check: 'M5 13l4 4L19 7',
  circle: 'M12 2a10 10 0 100 20 10 10 0 000-20z',
  'chevron-right': 'M9 18l6-6-6-6',
  'chevron-down': 'M6 9l6 6 6-6',
  'arrow-left': 'M19 12H5m7-7l-7 7 7 7',
  'arrow-right': 'M5 12h14m-7-7l7 7-7 7',
  reset: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  bug: 'M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z', // simplified
  lightbulb: 'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 0a12.06 12.06 0 00-4.5 0',
};

export function Icon({ name, size = 20, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}
```

- [ ] **Шаг 5: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add UI primitives (Button, Card, Badge, Icon)"
```

---

### Task 4: Layout-компоненты — Header и Footer

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/Footer.tsx`

- [ ] **Шаг 1: Создать Header**

`src/components/layout/Header.tsx`:
```tsx
import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-14 bg-[#1B1B1F] border-b border-[#343A46] flex items-center px-6">
      <div className="flex items-center gap-3 max-w-[1280px] mx-auto w-full">
        <Link href="/learn/get-started/quick-start" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          {/* React logo SVG */}
          <svg width="24" height="24" viewBox="-10.5 -9.45 21 18.9" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#58C4DC]">
            <circle cx="0" cy="0" r="2" fill="currentColor"/>
            <g stroke="currentColor" strokeWidth="1.5" fill="none">
              <ellipse rx="10" ry="4.5"/>
              <ellipse rx="10" ry="4.5" transform="rotate(60)"/>
              <ellipse rx="10" ry="4.5" transform="rotate(120)"/>
            </g>
          </svg>
          <span className="text-[#F5F6F7] font-semibold text-base">React Документация</span>
        </Link>
        <span className="text-[#999DA5] text-xs bg-[#2B2B30] px-2 py-0.5 rounded">v19</span>
      </div>
    </header>
  );
}
```

- [ ] **Шаг 2: Создать Footer**

`src/components/layout/Footer.tsx`:
```tsx
export function Footer() {
  return (
    <footer className="border-t border-[#343A46] py-6 px-6">
      <div className="max-w-[1280px] mx-auto text-center text-[#999DA5] text-sm">
        <p>Построено на Next.js + MDX. Контент основан на{' '}
          <a href="https://react.dev/learn" target="_blank" rel="noopener noreferrer" className="text-[#58C4DC] hover:underline">
            react.dev
          </a>
        </p>
      </div>
    </footer>
  );
}
```

- [ ] **Шаг 3: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add Header and Footer layout components"
```

---

### Task 5: Layout-компонент — Sidebar

**Files:**
- Create: `src/components/layout/Sidebar.tsx`
- Create: `src/components/layout/SidebarSection.tsx` (опционально — можно внутри Sidebar)

- [ ] **Шаг 1: Создать Sidebar**

`src/components/layout/Sidebar.tsx`:
```tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { sections } from '@/lib/sections';
import { loadProgress, loadProgressFromLocalStorage } from '@/lib/progress';
import { ProgressMap } from '@/types';
import { Icon } from '@/components/ui/Icon';

export function Sidebar() {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState<ProgressMap>({});

  // Load progress
  useEffect(() => {
    const local = loadProgressFromLocalStorage();
    loadProgress().then(server => {
      setProgress({ ...local, ...server });
    }).catch(() => {
      setProgress(local);
    });
  }, []);

  // Auto-expand current section
  useEffect(() => {
    const match = pathname.match(/^\/learn\/([^/]+)\/([^/]+)/);
    if (match) {
      setExpandedSections(prev => new Set([...prev, match[1]]));
    }
  }, [pathname]);

  const toggleSection = useCallback((slug: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }, []);

  const isCurrentPage = (section: string, slug: string) =>
    pathname === `/learn/${section}/${slug}`;

  const isCompleted = (section: string, slug: string) =>
    progress[`/learn/${section}/${slug}`]?.completed === true;

  return (
    <aside className="w-[280px] flex-shrink-0 border-r border-[#343A46] h-[calc(100vh-56px)] sticky top-14 overflow-y-auto py-6 px-4 hidden lg:block">
      <nav>
        {sections.map(section => (
          <div key={section.slug} className="mb-4">
            <button
              onClick={() => toggleSection(section.slug)}
              className="flex items-center justify-between w-full text-left py-1.5 px-2 rounded text-[#999DA5] text-xs font-semibold tracking-wider uppercase hover:text-[#F5F6F7] transition-colors"
            >
              {section.title}
              <Icon
                name="chevron-down"
                size={12}
                className={`transition-transform duration-200 ${expandedSections.has(section.slug) ? 'rotate-0' : '-rotate-90'}`}
              />
            </button>

            <div className={`overflow-hidden transition-all duration-250 ${expandedSections.has(section.slug) ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <ul className="mt-1 space-y-0.5">
                {section.pages.map(page => (
                  <li key={page.slug}>
                    <Link
                      href={`/learn/${section.slug}/${page.slug}`}
                      className={`flex items-center gap-2 py-1.5 px-2 rounded text-sm transition-colors ${
                        isCurrentPage(section.slug, page.slug)
                          ? 'bg-[#58C4DC]/15 text-[#58C4DC] font-medium'
                          : 'text-[#999DA5] hover:text-[#F5F6F7] hover:bg-[#343A46]'
                      }`}
                    >
                      {isCompleted(section.slug, page.slug) ? (
                        <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[#4CAF50]/20 text-[#4CAF50] flex items-center justify-center">
                          <Icon name="check" size={10} />
                        </span>
                      ) : (
                        <span className="flex-shrink-0 w-4 h-4 rounded-full border border-[#343A46]" />
                      )}
                      <span className="truncate">{page.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
```

- [ ] **Шаг 2: Проверить, что sections.ts корректно экспортирует pages со slug**

В `src/lib/sections.ts` структура должна быть:
```typescript
export interface SectionPage {
  slug: string;
  title: string;
  section: string;
  order: number;
  prev: string | null;
  next: string | null;
}
```
И каждый page имеет поле `slug`.

- [ ] **Шаг 3: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add Sidebar with expandable sections and progress indicators"
```

---

### Task 6: TableOfContents и PrevNext

**Files:**
- Create: `src/components/layout/TableOfContents.tsx`
- Create: `src/components/layout/PrevNext.tsx`

- [ ] **Шаг 1: Создать TableOfContents (со scroll-spy)**

`src/components/layout/TableOfContents.tsx`:
```tsx
'use client';

import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    // Extract headings from main content
    const article = document.querySelector('article');
    if (!article) return;

    const elements = article.querySelectorAll('h2, h3');
    const items: TocItem[] = [];
    elements.forEach(el => {
      const id = el.id || el.textContent?.toLowerCase().replace(/\s+/g, '-') || '';
      if (!el.id) el.id = id;
      items.push({
        id,
        text: el.textContent || '',
        level: el.tagName === 'H2' ? 2 : 3,
      });
    });
    setHeadings(items);

    // Scroll spy
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -80% 0px' }
    );

    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav className="w-[220px] flex-shrink-0 hidden xl:block">
      <div className="sticky top-20 py-6">
        <h4 className="text-xs font-semibold text-[#999DA5] uppercase tracking-wider mb-3 px-2">
          На этой странице
        </h4>
        <ul className="space-y-1">
          {headings.map(heading => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={`block py-1 text-sm transition-colors border-l-2 ${
                  heading.id === activeId
                    ? 'border-[#58C4DC] text-[#58C4DC]'
                    : 'border-transparent text-[#999DA5] hover:text-[#F5F6F7] hover:border-[#343A46]'
                } ${heading.level === 3 ? 'pl-6' : 'pl-3'}`}
                onClick={e => {
                  e.preventDefault();
                  document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
```

- [ ] **Шаг 2: Создать PrevNext**

`src/components/layout/PrevNext.tsx`:
```tsx
'use client';

import Link from 'next/link';
import { SectionPage } from '@/types';
import { Icon } from '@/components/ui/Icon';

interface PrevNextProps {
  prev: SectionPage | null;
  next: SectionPage | null;
}

export function PrevNext({ prev, next }: PrevNextProps) {
  return (
    <nav className="flex justify-between items-start pt-8 mt-8 border-t border-[#343A46] gap-4">
      {prev ? (
        <Link
          href={`/learn/${prev.section}/${prev.slug}`}
          className="group flex flex-col items-start text-left max-w-[45%]"
        >
          <span className="text-xs text-[#999DA5] mb-1 flex items-center gap-1">
            <Icon name="arrow-left" size={12} />
            Предыдущая
          </span>
          <span className="text-[#58C4DC] group-hover:text-[#73D2E6] transition-colors text-sm font-medium">
            {prev.title}
          </span>
        </Link>
      ) : <div />}

      {next ? (
        <Link
          href={`/learn/${next.section}/${next.slug}`}
          className="group flex flex-col items-end text-right max-w-[45%]"
        >
          <span className="text-xs text-[#999DA5] mb-1 flex items-center gap-1">
            Следующая
            <Icon name="arrow-right" size={12} />
          </span>
          <span className="text-[#58C4DC] group-hover:text-[#73D2E6] transition-colors text-sm font-medium">
            {next.title}
          </span>
        </Link>
      ) : <div />}
    </nav>
  );
}
```

- [ ] **Шаг 3: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add TableOfContents with scroll-spy and PrevNext navigation"
```

---

### Task 7: AppLayout — сборка всего Layout

**Files:**
- Create: `src/components/layout/AppLayout.tsx`

- [ ] **Шаг 1: Создать AppLayout**

`src/components/layout/AppLayout.tsx`:
```tsx
import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { TableOfContents } from './TableOfContents';
import { Footer } from './Footer';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#1B1B1F] text-[#F5F6F7] flex flex-col">
      <Header />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 min-w-0">
          <div className="flex">
            {/* Content area */}
            <article className="flex-1 min-w-0 px-6 py-8 max-w-[720px] mx-auto w-full">
              {children}
            </article>

            {/* Right sidebar: TOC */}
            <TableOfContents />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
```

- [ ] **Шаг 2: Обновить корневой layout**

`src/app/layout.tsx`:
```tsx
import type { Metadata } from 'next';
import { AppLayout } from '@/components/layout/AppLayout';
import './globals.css';

export const metadata: Metadata = {
  title: 'React Документация',
  description: 'Перевод официальной документации React на русский язык с интерактивными примерами и тестами',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  );
}
```

- [ ] **Шаг 3: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add AppLayout combining Header, Sidebar, TOC, and Footer"
```

---

### Task 8: Прогресс-компоненты — ProgressCheckbox и обновление Sidebar

**Files:**
- Create: `src/components/content/ProgressCheckbox.tsx`

- [ ] **Шаг 1: Создать ProgressCheckbox**

`src/components/content/ProgressCheckbox.tsx`:
```tsx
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
    loadProgress().then(server => {
      const merged = { ...local, ...server };
      if (merged[pagePath]?.completed) {
        setState('checked');
      }
    }).catch(() => {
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
      setTimeout(() => setState(newCompleted ? 'checked' : 'unchecked'), 2000);
    } catch {
      setState(state); // revert on error
    }
  }, [pagePath, state]);

  return (
    <div className="mt-12 pt-6 border-t border-[#343A46]">
      <button
        onClick={handleToggle}
        disabled={state === 'saving'}
        className="flex items-center gap-3 text-sm text-[#999DA5] hover:text-[#F5F6F7] transition-colors disabled:opacity-50"
      >
        <span className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
          state === 'checked' || state === 'saved'
            ? 'bg-[#4CAF50] border-[#4CAF50]'
            : 'border-[#343A46]'
        }`}>
          {(state === 'checked' || state === 'saved') && (
            <Icon name="check" size={12} className="text-[#1B1B1F]" />
          )}
          {state === 'saving' && (
            <svg className="animate-spin w-3 h-3 text-[#58C4DC]" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="50" strokeLinecap="round" />
            </svg>
          )}
        </span>
        <span>
          {state === 'checked' && 'Тема пройдена'}
          {state === 'unchecked' && 'Отметить как пройденное'}
          {state === 'saving' && 'Сохранение...'}
          {state === 'saved' && '✓ Сохранено'}
        </span>
      </button>
    </div>
  );
}
```

- [ ] **Шаг 2: Обновить Sidebar для реактивного обновления прогресса**

Добавить в Sidebar подписку на кастомное событие `progress-changed`, которое будет диспатчиться из ProgressCheckbox.

В `ProgressCheckbox` добавить после успешного сохранения:
```typescript
window.dispatchEvent(new CustomEvent('progress-changed', { detail: { pagePath, completed: newCompleted } }));
```

В `Sidebar` добавить слушатель:
```typescript
useEffect(() => {
  const handler = (e: Event) => {
    const { pagePath, completed } = (e as CustomEvent).detail;
    setProgress(prev => ({ ...prev, [pagePath]: { completed, timestamp: new Date().toISOString() } }));
  };
  window.addEventListener('progress-changed', handler);
  return () => window.removeEventListener('progress-changed', handler);
}, []);
```

- [ ] **Шаг 3: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add ProgressCheckbox with save states and reactive Sidebar update"
```

---

### Task 9: SandpackBlock

**Files:**
- Create: `src/components/content/SandpackBlock.tsx`

- [ ] **Шаг 1: Создать SandpackBlock**

`src/components/content/SandpackBlock.tsx`:
```tsx
'use client';

import { Sandpack, SandpackProps } from '@codesandbox/sandpack-react';
import { Card } from '@/components/ui/Card';

// Dark theme matching our design
const customTheme = {
  colors: {
    surface1: '#232326',
    surface2: '#2B2B30',
    surface3: '#343A46',
    clickable: '#999DA5',
    base: '#F5F6F7',
    disabled: '#555',
    hover: '#444C58',
    accent: '#58C4DC',
    error: '#EF5350',
    errorSurface: '#2B2B30',
  },
  syntax: {
    plain: '#F5F6F7',
    comment: '#6A737D',
    keyword: '#58C4DC',
    tag: '#E06C75',
    punctuation: '#999DA5',
    definition: '#D19A66',
    property: '#61AFEF',
    static: '#D19A66',
    string: '#98C379',
  },
  font: {
    body: 'var(--font-mono)',
    mono: 'var(--font-mono)',
    size: '14px',
    lineHeight: '1.5',
  },
};

interface SandpackBlockProps {
  files?: SandpackProps['files'];
  template?: SandpackProps['template'];
  showResetButton?: boolean;
}

export function SandpackBlock({
  files,
  template = 'react',
  showResetButton = true,
}: SandpackBlockProps) {
  return (
    <div className="my-6">
      <Sandpack
        template={template}
        files={files}
        theme={customTheme}
        options={{
          showNavigator: true,
          showTabs: true,
          showLineNumbers: true,
          showInlineErrors: true,
          editorWidthPercentage: 50,
          resizablePanels: true,
        }}
      />
    </div>
  );
}
```

- [ ] **Шаг 2: Добавить простой тестовый пример на главную страницу для проверки**

Создать `src/app/page.tsx`:
```tsx
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/learn/get-started/quick-start');
}
```

Создать `src/app/learn/[section]/[slug]/page.tsx` (временный, чтобы проверить Sandpack):
```tsx
import { SandpackBlock } from '@/components/content/SandpackBlock';

export default function Page() {
  return (
    <div>
      <h1>Test Sandpack</h1>
      <SandpackBlock
        files={{
          '/App.js': `export default function App() {
  const [count, setCount] = React.useState(0);
  return (
    <div>
      <h1>Hello Sandpack!</h1>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}`,
        }}
      />
    </div>
  );
}
```

- [ ] **Шаг 3: Проверить Sandpack в браузере**

```bash
npm run dev
# Открыть http://localhost:3000/learn/get-started/quick-start
# Sandpack должен отображаться и работать
```

- [ ] **Шаг 4: Коммит**

```bash
git add -A
git commit -m "feat: add SandpackBlock with custom dark theme"
```

---

### Task 10: QuizBlock

**Files:**
- Create: `src/components/content/QuizBlock.tsx`

- [ ] **Шаг 1: Создать QuizBlock**

`src/components/content/QuizBlock.tsx`:
```tsx
'use client';

import { useState, useCallback } from 'react';
import { QuizQuestion } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';

interface QuizBlockProps {
  questions: QuizQuestion[];
}

type QuizPhase = 'answering' | 'results';

export function QuizBlock({ questions }: QuizBlockProps) {
  const [phase, setPhase] = useState<QuizPhase>('answering');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const allAnswered = questions.every(q => answers[q.id] !== undefined);
  const correctCount = questions.filter(q => answers[q.id] === q.correctIndex).length;

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    if (phase === 'results') return;
    setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  }, [phase]);

  const handleCheck = () => {
    setPhase('results');
    setCurrentQuestion(0);
  };

  const handleRetry = () => {
    setPhase('answering');
    setAnswers({});
    setCurrentQuestion(0);
  };

  const current = questions[currentQuestion];

  return (
    <Card className="my-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#F5F6F7]">Проверь себя</h3>
        <Badge variant="info">
          {currentQuestion + 1} / {questions.length}
        </Badge>
      </div>

      {/* Question */}
      <div className="mb-4">
        <p className="text-[#F5F6F7] font-medium mb-4">{current.question}</p>

        <div className="space-y-2">
          {current.options.map((option, i) => {
            const isSelected = answers[current.id] === i;
            const isCorrect = i === current.correctIndex;
            const showResult = phase === 'results';

            let optionStyle = 'border-[#343A46] hover:border-[#444C58] hover:bg-[#343A46]';
            if (showResult && isCorrect) {
              optionStyle = 'border-[#4CAF50] bg-[#4CAF50]/10';
            } else if (showResult && isSelected && !isCorrect) {
              optionStyle = 'border-[#EF5350] bg-[#EF5350]/10';
            } else if (isSelected) {
              optionStyle = 'border-[#58C4DC] bg-[#58C4DC]/10';
            }

            return (
              <button
                key={i}
                onClick={() => selectAnswer(current.id, i)}
                className={`w-full text-left p-3 rounded border transition-all duration-200 ${optionStyle} text-[#F5F6F7]`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs ${
                    showResult && isCorrect
                      ? 'border-[#4CAF50] bg-[#4CAF50] text-[#1B1B1F]'
                      : showResult && isSelected && !isCorrect
                      ? 'border-[#EF5350] bg-[#EF5350] text-[#1B1B1F]'
                      : isSelected
                      ? 'border-[#58C4DC] bg-[#58C4DC] text-[#1B1B1F]'
                      : 'border-[#343A46]'
                  }`}>
                    {showResult && isCorrect && <Icon name="check" size={10} />}
                    {showResult && isSelected && !isCorrect && '✗'}
                    {(!showResult && isSelected) && '●'}
                  </span>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question navigation (only in answering phase) */}
      {phase === 'answering' && (
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            ← Назад
          </Button>

          {currentQuestion < questions.length - 1 ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentQuestion(prev => prev + 1)}
              disabled={answers[current.id] === undefined}
            >
              Далее →
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleCheck}
              disabled={!allAnswered}
            >
              Проверить ответы
            </Button>
          )}
        </div>
      )}

      {/* Results view */}
      {phase === 'results' && (
        <div className="mt-6 pt-4 border-t border-[#343A46]">
          {/* Navigation between questions in results */}
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              ← Предыдущий
            </Button>
            <span className="text-sm text-[#999DA5]">
              Вопрос {currentQuestion + 1} из {questions.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
              disabled={currentQuestion === questions.length - 1}
            >
              Следующий →
            </Button>
          </div>

          {/* Explanation for current question */}
          <div className="bg-[#232326] rounded p-4 border border-[#343A46]">
            <p className="text-sm text-[#999DA5] leading-relaxed">
              <span className="text-[#58C4DC] font-medium">Пояснение: </span>
              {current.explanation}
            </p>
          </div>

          {/* Score */}
          <div className="mt-6 pt-4 border-t border-[#343A46] flex items-center justify-between">
            <div>
              <span className="text-[#F5F6F7] font-medium">
                {correctCount} / {questions.length}
              </span>
              <span className="text-[#999DA5] text-sm"> правильно</span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleRetry}>
              Пройти заново
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
```

- [ ] **Шаг 2: Проверить сборку**

```bash
npm run build
```

- [ ] **Шаг 3: Коммит**

```bash
git add -A
git commit -m "feat: add QuizBlock with multiple-choice test format"
```

---

### Task 11: EdgeCaseBlock

**Files:**
- Create: `src/components/content/EdgeCaseBlock.tsx`

- [ ] **Шаг 1: Создать EdgeCaseBlock**

`src/components/content/EdgeCaseBlock.tsx`:
```tsx
import { EdgeCase } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';

interface EdgeCaseBlockProps {
  cases: EdgeCase[];
}

export function EdgeCaseBlock({ cases }: EdgeCaseBlockProps) {
  return (
    <div className="my-8 space-y-6">
      <h3 className="text-lg font-semibold text-[#F5F6F7] flex items-center gap-2">
        <Icon name="bug" size={20} className="text-[#FFA726]" />
        Типичные ошибки
      </h3>

      {cases.map((edgeCase, i) => (
        <Card key={i}>
          <div className="flex items-start gap-2 mb-3">
            <Badge variant="warning">Проблема</Badge>
            <h4 className="text-[#F5F6F7] font-medium">{edgeCase.title}</h4>
          </div>

          <p className="text-[#999DA5] text-sm mb-3">{edgeCase.problem}</p>

          {/* Code example */}
          {edgeCase.code && (
            <pre className="bg-[#161618] rounded-md p-4 mb-3 overflow-x-auto text-sm">
              <code>{edgeCase.code}</code>
            </pre>
          )}

          {/* Explanation */}
          <div className="bg-[#232326] rounded p-3 border-l-2 border-[#FFA726] mb-3">
            <p className="text-sm text-[#999DA5]">
              <span className="text-[#FFA726] font-medium">🔍 Почему: </span>
              {edgeCase.explanation}
            </p>
          </div>

          {/* Fix */}
          <div className="bg-[#232326] rounded p-3 border-l-2 border-[#4CAF50]">
            <p className="text-sm text-[#999DA5]">
              <span className="text-[#4CAF50] font-medium">✅ Как исправить: </span>
              {edgeCase.fix}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
```

- [ ] **Шаг 2: Проверить сборку и коммит**

```bash
npm run build
git add -A
git commit -m "feat: add EdgeCaseBlock for common mistakes and pitfalls"
```

---

### Task 12: MDX-рендеринг, роутинг и тестовая страница

**Files:**
- Create: `src/lib/content.ts`
- Create: `src/content/get-started/quick-start.mdx` (тестовая)
- Create: `src/app/learn/[section]/[slug]/page.tsx`
- Modify: `next.config.ts` (или `next.config.mjs`)

- [ ] **Шаг 1: Настроить next.config для MDX**

Если используется `next-mdx-remote`, то в page.tsx рендерим на сервере. Но проще — использовать `@next/mdx`.

Проверим текущий next.config:
```bash
cat next.config.ts
```

Обновить `next.config.ts`:
```typescript
import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
};

const withMDX = createMDX();
export default withMDX(nextConfig);
```

- [ ] **Шаг 2: Создать утилиту загрузки контента**

`src/lib/content.ts`:
```typescript
import { SectionPage, PageMeta } from '@/types';
import { sections } from './sections';

export function getPageBySlug(section: string, slug: string): SectionPage | undefined {
  const sec = sections.find(s => s.slug === section);
  return sec?.pages.find(p => p.slug === slug);
}

export function getPrevNext(section: string, slug: string): {
  prev: SectionPage | null;
  next: SectionPage | null;
} {
  const page = getPageBySlug(section, slug);
  if (!page) return { prev: null, next: null };

  let prev: SectionPage | null = null;
  let next: SectionPage | null = null;

  if (page.prev) {
    prev = getPageBySlug(section, page.prev) || null;
  }
  if (page.next) {
    next = getPageBySlug(section, page.next) || null;
  }

  return { prev, next };
}

export function getAllSlugs(): { section: string; slug: string }[] {
  const slugs: { section: string; slug: string }[] = [];
  for (const section of sections) {
    for (const page of section.pages) {
      slugs.push({ section: section.slug, slug: page.slug });
    }
  }
  return slugs;
}
```

- [ ] **Шаг 3: Создать страницу контента (App Router)**

`src/app/learn/[section]/[slug]/page.tsx`:
```tsx
import { notFound } from 'next/navigation';
import { getPageBySlug, getPrevNext, getAllSlugs } from '@/lib/content';
import { PrevNext } from '@/components/layout/PrevNext';
import { ProgressCheckbox } from '@/components/content/ProgressCheckbox';

interface PageProps {
  params: Promise<{ section: string; slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs();
}

export default async function LearnPage({ params }: PageProps) {
  const { section, slug } = await params;
  const page = getPageBySlug(section, slug);

  if (!page) {
    notFound();
  }

  const { prev, next } = getPrevNext(section, slug);
  const pagePath = `/learn/${section}/${slug}`;

  // Dynamic MDX import
  let Content: React.ComponentType;
  try {
    const mod = await import(`@/content/${section}/${slug}.mdx`);
    Content = mod.default;
  } catch {
    // MDX file not found yet — show placeholder
    Content = () => (
      <div>
        <h1>{page.title}</h1>
        <p className="text-[#999DA5]">Контент для этой страницы находится в разработке.</p>
      </div>
    );
  }

  return (
    <>
      <Content />
      <PrevNext prev={prev} next={next} />
      <ProgressCheckbox pagePath={pagePath} />
    </>
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { section, slug } = await params;
  const page = getPageBySlug(section, slug);
  return {
    title: page ? `${page.title} — React Документация` : 'Страница не найдена',
  };
}
```

- [ ] **Шаг 4: Создать тестовую MDX-страницу**

`src/content/get-started/quick-start.mdx`:
```mdx
import { SandpackBlock } from '@/components/content/SandpackBlock';
import { QuizBlock } from '@/components/content/QuizBlock';
import { EdgeCaseBlock } from '@/components/content/EdgeCaseBlock';

# Быстрый старт

Добро пожаловать в документацию React! Эта страница познакомит тебя с 80% концепций React, которые ты будешь использовать ежедневно.

## Создание и вложение компонентов

React-приложения состоят из *компонентов*. Компонент — это часть UI, которая имеет свою логику и внешний вид.

<SandpackBlock
  files={{
    '/App.js': `export default function MyApp() {
  return (
    <div>
      <h1>Добро пожаловать в React</h1>
      <MyButton />
    </div>
  );
}

function MyButton() {
  return <button>Я кнопка</button>;
}`,
  }}
/>

## Проверь себя

<QuizBlock
  questions={[
    {
      id: "q1",
      question: "Почему имена React-компонентов должны начинаться с заглавной буквы?",
      options: [
        "A: Это требование JavaScript — имена функций с большой буквы",
        "B: React использует заглавные буквы, чтобы отличать компоненты от HTML-тегов в JSX",
        "C: Это просто соглашение, технически можно использовать строчные",
        "D: Babel требует заглавные буквы для компиляции JSX"
      ],
      correctIndex: 1,
      explanation: "React различает встроенные HTML-элементы (div, span) и пользовательские компоненты по первой букве имени. Строчные имена воспринимаются как HTML-теги и передаются в DOM как строки, а заглавные — как ссылки на компоненты."
    },
    {
      id: "q2",
      question: "Что вернёт компонент, если он возвращает несколько JSX-элементов без обёртки?",
      options: [
        "A: React автоматически обернёт их в <div>",
        "B: Будет ошибка компиляции, JSX требует один корневой элемент",
        "C: Элементы будут отрендерены как соседние в DOM",
        "D: React выбросит ошибку во время выполнения"
      ],
      correctIndex: 1,
      explanation: "JSX компилируется в вызовы React.createElement, а функция в JavaScript может вернуть только одно значение. Поэтому JSX-выражение должно иметь один корневой элемент. Можно использовать Fragment (<>...</>) как обёртку без добавления лишнего DOM-узла."
    }
  ]}
/>

## Типичные ошибки

<EdgeCaseBlock
  cases={[
    {
      title: "Забытый экспорт компонента",
      problem: "Компонент объявлен, но при попытке использования в другом файле возникает ошибка «Component is not defined».",
      code: `// MyButton.js
function MyButton() {  // ← нет export
  return <button>Click</button>;
}

// App.js
import { MyButton } from './MyButton'; // ← ошибка!`,
      explanation: "Если компонент не экспортирован (export default или именованный export), он недоступен в других модулях. React-компоненты — это обычные функции JavaScript, и к ним применяются те же правила модульной системы.",
      fix: "Добавить export default перед функцией компонента или использовать именованный экспорт (export function MyButton). Для default-экспорта импорт будет без фигурных скобок: import MyButton from './MyButton'"
    },
    {
      title: "Мутация состояния напрямую",
      problem: "Прямое изменение объекта состояния не вызывает ререндер и приводит к трудноуловимым багам с рассинхронизацией UI.",
      code: `const [user, setUser] = useState({ name: 'Alice', age: 25 });
// ❌ НЕПРАВИЛЬНО:
user.age = 26;
setUser(user); // React не видит изменений!`,
      explanation: "React сравнивает состояние по ссылке (Object.is). Мутация существующего объекта не меняет ссылку, поэтому React считает, что состояние не изменилось, и пропускает ререндер.",
      fix: "Всегда создавать новый объект: setUser({ ...user, age: 26 }) или setUser(prev => ({ ...prev, age: 26 }))"
    }
  ]}
/>
```

- [ ] **Шаг 5: Создать корневую страницу с редиректом**

`src/app/page.tsx`:
```tsx
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/learn/get-started/quick-start');
}
```

- [ ] **Шаг 6: Проверить сборку и dev-сервер**

```bash
npm run build
# Проверить: страница грузится, компоненты рендерятся
```

- [ ] **Шаг 7: Коммит**

```bash
git add -A
git commit -m "feat: add MDX rendering, routing, and test page with all components"
```

---

### Task 13: Финальная верификация Фазы 0

- [ ] **Шаг 1: Полная проверка сборки**

```bash
npm run build
```

Убедиться, что:
- Build successful (без ошибок)
- Все статические страницы сгенерированы
- Нет warnings о неиспользуемых переменных/импортах

- [ ] **Шаг 2: Проверить работу всех компонентов в dev-режиме**

```bash
npm run dev
```

Открыть браузер и проверить:
- Лейаут: sidebar, контент, TOC — на месте
- Header с логотипом
- Sidebar: секции раскрываются, текущая страница подсвечена
- TOC: заголовки отображаются, scroll-spy работает
- Sandpack: редактор кода работает, превью обновляется
- Quiz: вопросы переключаются, ответы выбираются, результат показывается
- EdgeCase: блоки ошибок отображаются с оформлением
- Progress: чекбокс переключается, состояние сохраняется
- PrevNext: навигация показывает соседние страницы

- [ ] **Шаг 3: Финальный коммит Фазы 0**

```bash
git add -A
git commit -m "feat: complete Phase 0 — infrastructure, design system, all components ready"
```
