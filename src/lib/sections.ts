import { SectionMeta } from '@/types';

export const sections: SectionMeta[] = [
  {
    slug: 'get-started',
    title: 'GET STARTED',
    pages: [
      { slug: 'quick-start', title: 'Быстрый старт', section: 'get-started', order: 1, prev: null, next: 'installation' },
      { slug: 'installation', title: 'Установка', section: 'get-started', order: 2, prev: 'quick-start', next: 'editor-setup' },
      { slug: 'editor-setup', title: 'Настройка редактора', section: 'get-started', order: 3, prev: 'installation', next: 'react-devtools' },
      { slug: 'react-devtools', title: 'React Developer Tools', section: 'get-started', order: 4, prev: 'editor-setup', next: null },
    ],
  },
  {
    slug: 'describing-the-ui',
    title: 'DESCRIBING THE UI',
    pages: [
      { slug: 'your-first-component', title: 'Твой первый компонент', section: 'describing-the-ui', order: 1, prev: null, next: 'importing-exporting' },
      { slug: 'importing-exporting', title: 'Импорт и экспорт компонентов', section: 'describing-the-ui', order: 2, prev: 'your-first-component', next: 'writing-markup-with-jsx' },
      { slug: 'writing-markup-with-jsx', title: 'Разметка с JSX', section: 'describing-the-ui', order: 3, prev: 'importing-exporting', next: 'javascript-in-jsx' },
      { slug: 'javascript-in-jsx', title: 'JavaScript в JSX с фигурными скобками', section: 'describing-the-ui', order: 4, prev: 'writing-markup-with-jsx', next: 'passing-props' },
      { slug: 'passing-props', title: 'Передача пропсов в компонент', section: 'describing-the-ui', order: 5, prev: 'javascript-in-jsx', next: 'conditional-rendering' },
      { slug: 'conditional-rendering', title: 'Условный рендеринг', section: 'describing-the-ui', order: 6, prev: 'passing-props', next: 'rendering-lists' },
      { slug: 'rendering-lists', title: 'Рендеринг списков', section: 'describing-the-ui', order: 7, prev: 'conditional-rendering', next: 'keeping-components-pure' },
      { slug: 'keeping-components-pure', title: 'Чистота компонентов', section: 'describing-the-ui', order: 8, prev: 'rendering-lists', next: 'your-ui-as-a-tree' },
      { slug: 'your-ui-as-a-tree', title: 'UI как дерево', section: 'describing-the-ui', order: 9, prev: 'keeping-components-pure', next: null },
    ],
  },
  {
    slug: 'adding-interactivity',
    title: 'ADDING INTERACTIVITY',
    pages: [
      { slug: 'responding-to-events', title: 'Обработка событий', section: 'adding-interactivity', order: 1, prev: null, next: 'state-a-components-memory' },
      { slug: 'state-a-components-memory', title: 'State: память компонента', section: 'adding-interactivity', order: 2, prev: 'responding-to-events', next: 'render-and-commit' },
      { slug: 'render-and-commit', title: 'Рендер и коммит', section: 'adding-interactivity', order: 3, prev: 'state-a-components-memory', next: 'state-as-a-snapshot' },
      { slug: 'state-as-a-snapshot', title: 'State как снимок', section: 'adding-interactivity', order: 4, prev: 'render-and-commit', next: 'queueing-state-updates' },
      { slug: 'queueing-state-updates', title: 'Очередь обновлений state', section: 'adding-interactivity', order: 5, prev: 'state-as-a-snapshot', next: 'updating-objects-in-state' },
      { slug: 'updating-objects-in-state', title: 'Обновление объектов в state', section: 'adding-interactivity', order: 6, prev: 'queueing-state-updates', next: 'updating-arrays-in-state' },
      { slug: 'updating-arrays-in-state', title: 'Обновление массивов в state', section: 'adding-interactivity', order: 7, prev: 'updating-objects-in-state', next: null },
    ],
  },
  {
    slug: 'managing-state',
    title: 'MANAGING STATE',
    pages: [
      { slug: 'reacting-to-input-with-state', title: 'Реакция на ввод через state', section: 'managing-state', order: 1, prev: null, next: 'choosing-the-state-structure' },
      { slug: 'choosing-the-state-structure', title: 'Выбор структуры state', section: 'managing-state', order: 2, prev: 'reacting-to-input-with-state', next: 'sharing-state-between-components' },
      { slug: 'sharing-state-between-components', title: 'Разделение state между компонентами', section: 'managing-state', order: 3, prev: 'choosing-the-state-structure', next: 'preserving-and-resetting-state' },
      { slug: 'preserving-and-resetting-state', title: 'Сохранение и сброс state', section: 'managing-state', order: 4, prev: 'sharing-state-between-components', next: 'extracting-state-logic-into-a-reducer' },
      { slug: 'extracting-state-logic-into-a-reducer', title: 'Вынос логики state в reducer', section: 'managing-state', order: 5, prev: 'preserving-and-resetting-state', next: 'passing-data-deeply-with-context' },
      { slug: 'passing-data-deeply-with-context', title: 'Передача данных через Context', section: 'managing-state', order: 6, prev: 'extracting-state-logic-into-a-reducer', next: 'scaling-up-with-reducer-and-context' },
      { slug: 'scaling-up-with-reducer-and-context', title: 'Масштабирование с Reducer и Context', section: 'managing-state', order: 7, prev: 'passing-data-deeply-with-context', next: null },
    ],
  },
  {
    slug: 'escape-hatches',
    title: 'ESCAPE HATCHES',
    pages: [
      { slug: 'referencing-values-with-refs', title: 'Ссылки на значения через refs', section: 'escape-hatches', order: 1, prev: null, next: 'manipulating-the-dom-with-refs' },
      { slug: 'manipulating-the-dom-with-refs', title: 'Манипуляции с DOM через refs', section: 'escape-hatches', order: 2, prev: 'referencing-values-with-refs', next: 'synchronizing-with-effects' },
      { slug: 'synchronizing-with-effects', title: 'Синхронизация с Effects', section: 'escape-hatches', order: 3, prev: 'manipulating-the-dom-with-refs', next: 'you-might-not-need-an-effect' },
      { slug: 'you-might-not-need-an-effect', title: 'Возможно, Effect не нужен', section: 'escape-hatches', order: 4, prev: 'synchronizing-with-effects', next: 'lifecycle-of-reactive-effects' },
      { slug: 'lifecycle-of-reactive-effects', title: 'Жизненный цикл реактивных Effects', section: 'escape-hatches', order: 5, prev: 'you-might-not-need-an-effect', next: 'separating-events-from-effects' },
      { slug: 'separating-events-from-effects', title: 'Отделение событий от Effects', section: 'escape-hatches', order: 6, prev: 'lifecycle-of-reactive-effects', next: 'removing-effect-dependencies' },
      { slug: 'removing-effect-dependencies', title: 'Удаление зависимостей Effect', section: 'escape-hatches', order: 7, prev: 'separating-events-from-effects', next: 'reusing-logic-with-custom-hooks' },
      { slug: 'reusing-logic-with-custom-hooks', title: 'Переиспользование логики с Custom Hooks', section: 'escape-hatches', order: 8, prev: 'removing-effect-dependencies', next: null },
    ],
  },
];
