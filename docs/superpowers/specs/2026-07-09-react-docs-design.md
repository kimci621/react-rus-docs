# React Документация — Спецификация проекта

> **Цель:** Полная копия react.dev/learn на русском языке с интерактивными примерами, тестами и эдж-кейсами для сеньор-разработчиков, переходящих на React.

---

## 1. Архитектура

### Технический стек
- **Next.js 14+ App Router** + React 19 + TypeScript (strict)
- **Tailwind CSS** v4 — тёмная тема по умолчанию
- **MDX** v3 — хранение и рендеринг контента страниц
- **@codesandbox/sandpack-react** — интерактивные примеры кода
- **Статические MDX-файлы** — без базы данных, без CMS

### Структура проекта
```
src/
├── app/
│   ├── layout.tsx              ← корневой layout (AppLayout)
│   ├── page.tsx                ← редирект / → /learn/get-started/quick-start
│   ├── learn/
│   │   └── [section]/
│   │       └── [slug]/
│   │           └── page.tsx    ← рендерит MDX-страницу
│   └── capstone/
│       └── page.tsx            ← финальный проект
│
├── content/                    ← MDX-файлы с контентом
│   ├── get-started/
│   │   ├── quick-start.mdx
│   │   ├── installation.mdx
│   │   ├── editor-setup.mdx
│   │   └── react-devtools.mdx
│   ├── describing-the-ui/
│   │   ├── your-first-component.mdx
│   │   ├── importing-exporting.mdx
│   │   ├── writing-markup-with-jsx.mdx
│   │   ├── javascript-in-jsx.mdx
│   │   ├── passing-props.mdx
│   │   ├── conditional-rendering.mdx
│   │   ├── rendering-lists.mdx
│   │   ├── keeping-components-pure.mdx
│   │   └── your-ui-as-a-tree.mdx
│   ├── adding-interactivity/
│   │   ├── responding-to-events.mdx
│   │   ├── state-a-components-memory.mdx
│   │   ├── render-and-commit.mdx
│   │   ├── state-as-a-snapshot.mdx
│   │   ├── queueing-state-updates.mdx
│   │   ├── updating-objects-in-state.mdx
│   │   └── updating-arrays-in-state.mdx
│   ├── managing-state/
│   │   ├── reacting-to-input-with-state.mdx
│   │   ├── choosing-the-state-structure.mdx
│   │   ├── sharing-state-between-components.mdx
│   │   ├── preserving-and-resetting-state.mdx
│   │   ├── extracting-state-logic-into-a-reducer.mdx
│   │   ├── passing-data-deeply-with-context.mdx
│   │   └── scaling-up-with-reducer-and-context.mdx
│   └── escape-hatches/
│       ├── referencing-values-with-refs.mdx
│       ├── manipulating-the-dom-with-refs.mdx
│       ├── synchronizing-with-effects.mdx
│       ├── you-might-not-need-an-effect.mdx
│       ├── lifecycle-of-reactive-effects.mdx
│       ├── separating-events-from-effects.mdx
│       ├── removing-effect-dependencies.mdx
│       └── reusing-logic-with-custom-hooks.mdx
│
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx        ← корневая обёртка (header + sidebar + content + toc + footer)
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── TableOfContents.tsx
│   │   ├── Footer.tsx
│   │   └── PrevNext.tsx         ← навигация внизу страницы
│   │
│   ├── content/
│   │   ├── SandpackBlock.tsx    ← обёртка над @codesandbox/sandpack-react
│   │   ├── QuizBlock.tsx        ← тест с multiple-choice вопросами
│   │   ├── EdgeCaseBlock.tsx    ← блок «типичные ошибки»
│   │   └── ProgressCheckbox.tsx ← чекбокс сохранения прогресса
│   │
│   └── ui/                      ← примитивы дизайн-системы
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Icon.tsx
│
├── lib/
│   ├── content.ts               ← загрузка MDX, метаданные страниц, порядок
│   ├── progress.ts              ← чтение/запись progress.json
│   └── sections.ts              ← структура разделов и страниц (metadata)
│
├── styles/
│   └── globals.css              ← Tailwind + кастомные токены (CSS variables)
│
└── types/
    └── index.ts                 ← общие типы (PageMeta, QuizQuestion, EdgeCase, etc.)
```

### Роутинг
```
/                                          → 301 → /learn/get-started/quick-start
/learn/[section]/[slug]                    → MDX-страница
/capstone                                  → финальный проект (MDX)
```

### Генерация страниц
Страницы генерируются статически через `generateStaticParams`. Все MDX-файлы из `src/content/` обходятся на этапе сборки. Это даёт мгновенную загрузку и SEO.

---

## 2. Дизайн-система

### Токены (CSS Variables)

```css
:root {
  /* Фоны */
  --bg-page:        #1B1B1F;
  --bg-content:     #232326;
  --bg-card:        #2B2B30;
  --bg-code:        #161618;
  
  /* Текст */
  --text-primary:   #F5F6F7;
  --text-secondary: #999DA5;
  --text-link:      #58C4DC;
  
  /* Акцент */
  --accent:         #58C4DC;
  --accent-hover:   #73D2E6;
  --accent-dark:    #149ECA;
  
  /* Границы */
  --border:         #343A46;
  --border-hover:   #444C58;
  
  /* Семантические */
  --success:        #4CAF50;
  --error:          #EF5350;
  --warning:        #FFA726;
  
  /* Типографика */
  --font-sans:      'Optimistic Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono:      'Source Code Pro', 'Fira Code', monospace;
  --text-base:      1rem;
  --text-sm:        0.875rem;
  --leading-relaxed: 1.6;
  --leading-tight:  1.3;
  
  /* Геометрия */
  --sidebar-w:      280px;
  --toc-w:          220px;
  --content-max-w:  720px;
  --header-h:       56px;
  --radius-sm:      6px;
  --radius-md:      8px;
  
  /* Тени */
  --shadow-card:    0 1px 3px rgba(0,0,0,0.4);
  --shadow-hover:   0 4px 12px rgba(0,0,0,0.5);
}
```

### Типографика
| Уровень | Размер | Вес | Высота строки |
|---------|--------|-----|---------------|
| h1 | 2rem / 32px | 700 | 1.3 |
| h2 | 1.5rem / 24px | 700 | 1.3 |
| h3 | 1.25rem / 20px | 600 | 1.3 |
| Текст | 1rem / 16px | 400 | 1.6 |
| Мелкий | 0.875rem / 14px | 400 | 1.5 |
| Код | 0.9em | 400 | 1.5 |

---

## 3. Компоненты

### Layout-компоненты

| Компонент | Ответственность | Состояния |
|-----------|----------------|-----------|
| `AppLayout` | 3-колоночный макет, адаптив | Desktop / Tablet / Mobile |
| `Header` | Лого + название, sticky top | Scroll (тень) |
| `Sidebar` | Аккордеон секций, галочки прогресса | Collapsed / Expanded, Active item |
| `TableOfContents` | Якоря h2/h3, scroll-spy | Active/Inactive item |
| `PrevNext` | Навигация «← Пред | След →» | First page (нет prev), Last page (нет next) |
| `Footer` | Копирайт, ссылки | — |

### Контентные компоненты

| Компонент | Ответственность | Состояния |
|-----------|----------------|-----------|
| `SandpackBlock` | Интерактивный редактор + превью | Loading / Error / Ready |
| `QuizBlock` | Тест с multiple-choice | Unanswered → Waiting → Showing results |
| `EdgeCaseBlock` | Блок типичных ошибок с кодом и решением | — |
| `ProgressCheckbox` | Чекбокс сохранения прогресса | Unchecked / Checked / Saving / Saved |

---

## 4. Механика прогресса

### Хранение
Файл `/public/progress.json`:
```json
{
  "/learn/get-started/quick-start": { "completed": true, "timestamp": "2026-07-09T12:00:00Z" },
  "/learn/get-started/installation": { "completed": true, "timestamp": "2026-07-09T12:30:00Z" }
}
```

### Поток данных
1. При монтировании `ProgressCheckbox` делает `fetch('/progress.json')` + читает `localStorage` (бэкап)
2. При клике: ставит состояние → `fetch('/api/progress', { method: 'POST' })` → обновляет файл → обновляет localStorage
3. Sidebar читает `progress.json` для отображения галочек
4. API-роут `/api/progress` пишет в `/public/progress.json` на сервере

### Состояния чекбокса
```
unchecked → [клик] → saving (спиннер) → saved ("✓ Сохранено" на 2 сек) → checked
checked  → [клик] → saving → saved → unchecked
```

---

## 5. Контент страниц

### Структура MDX-страницы
```mdx
---
title: "Быстрый старт"        ← метаданные
section: "get-started"         ← секция
order: 1                       ← порядок в секции
prev: null                     ← предыдущая страница (slug)
next: "installation"           ← следующая страница (slug)
---

## Создание и вложение компонентов   ← перевод react.dev

React-приложения состоят из *компонентов*...

<SandpackBlock
  files={{ "App.js": `...` }}
/>

## Проверь себя

<QuizBlock
  questions={[
    {
      question: "Что произойдёт, если...",
      options: ["A: ...", "B: ...", "C: ...", "D: ..."],
      correctIndex: 2,
      explanation: "React полагается на порядок хуков..."
    },
    // ... 3-6 вопросов
  ]}
/>

## Типичные ошибки

<EdgeCaseBlock
  cases={[
    {
      title: "Бесконечный ререндер",
      problem: "...",
      code: `...`,
      explanation: "...",
      fix: "..."
    },
    // ...
  ]}
/>

<ProgressCheckbox pagePath="/learn/get-started/quick-start" />
```

---

## 6. Quiz (тестовый формат)

### Правила
- 3–6 вопросов на страницу
- Все вопросы обязательны (нельзя пропустить)
- Кнопка «Проверить ответы» неактивна, пока не выбраны ответы на все вопросы
- После проверки: подсветка правильных (зелёный) и неправильных (красный) ответов
- Пояснение к каждому вопросу (почему правильно, почему нет)
- Счёт: «X / Y правильно»
- Кнопка «Пройти заново» сбрасывает выборы

### Требования к вопросам
- Сложные, требуют понимания JavaScript и React
- Заставляют искать информацию, вспоминать основы JS
- Проверяют не механическое запоминание, а понимание

---

## 7. Финальный проект (Capstone)

Отдельная страница `/capstone` — самостоятельное MDX. Содержит техническое задание на мини-проект (~неделя работы):

### Что должен включать проект:
- **Современный стек**: Next.js, TypeScript, Tailwind
- **Роутинг**: несколько страниц (дашборд, профиль, список + детальная)
- **Аутентификация**: форма логина, защищённые роуты (моковая)
- **State management**: Context + useReducer или Zustand
- **Асинхронные запросы**: React Query / SWR / fetch + useEffect
- **Формы**: React Hook Form или управляемые компоненты
- **Визуализация**: графики (Recharts), карточки, таблицы
- **Эдж-кейсы**: обработка ошибок, loading states, empty states
- **Оптимизация**: useMemo, useCallback, React.memo, code splitting
- **Деплой**: инструкция по деплою на Vercel

### Формат выдачи
- Техническое задание с пунктами
- Критерии приёмки
- Рекомендованные библиотеки
- Не «сделай туду-лист», а реальный дашборд с графиками и данными

---

## 8. Мульти-агентная оркестрация

### Роли
| Роль | Ответственность |
|------|----------------|
| **Главный агент** | Контроль прогресса, диспетчеризация задач, приёмка |
| **Аналитик** | Фетч страницы react.dev → детальное ТЗ на русском |
| **Дизайнер** | Проверка/создание UI-компонентов под задачу |
| **Разработчик** | Сборка MDX-страницы с контентом |
| **Тестировщик** | Верификация по критериям, отклонение/принятие |

### Поток на каждую страницу
```
Главный агент выдаёт задачу: URL react.dev + инструкция
  → Аналитик: фетчит, переводит, готовит структуру MDX + вопросы + эдж-кейсы
    → Дизайнер: проверяет, все ли компоненты готовы; если нет — создаёт
      → Разработчик: собирает MDX-файл, подключает компоненты, проверяет сборку
        → Тестировщик: сверяет с ТЗ, проверяет критерии качества
          → [ОК] → Главный агент фиксирует прогресс
          → [НЕ ОК] → Возврат разработчику (макс. 5 итераций)
```

### Критерии приёмки для тестировщика
1. Весь контент react.dev переведён и присутствует в MDX
2. Примеры кода работают в Sandpack
3. 3–6 вопросов, все обязательные, пояснения есть
4. Минимум 1 эдж-кейс с кодом, объяснением и решением
5. Компоненты рендерятся без ошибок (next build проходит)
6. Страница открывается по правильному URL
7. Стили соответствуют дизайн-токенам
8. Прогресс сохраняется/восстанавливается

---

## 9. Фазы реализации

| Фаза | Содержание | Страниц | Приоритет |
|------|-----------|---------|-----------|
| **0** | Инфраструктура: проект, дизайн-система, Layout, все компоненты | - | 🔴 Критический |
| **1** | GET STARTED | 4 | 🔴 |
| **2** | DESCRIBING THE UI | 9 | 🔴 |
| **3** | ADDING INTERACTIVITY | 7 | 🟡 |
| **4** | MANAGING STATE | 7 | 🟡 |
| **5** | ESCAPE HATCHES | 8 | 🟢 |
| **6** | Capstone + финальное ревью + polish | 1 | 🟢 |

---

## 10. Допущения и ограничения

- **Нет CI/CD**: работаем локально, деплой вручную (или через Vercel CLI)
- **Нет i18n-библиотеки**: перевод вшит в MDX
- **Нет поиска**: поиск можно добавить позже (например, Pagefind)
- **Нет авторизации**: весь контент публичный
- **Прогресс на уровне файла**: `/public/progress.json` — без базы данных
