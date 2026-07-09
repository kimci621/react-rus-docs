export default function CapstonePage() {
  return (
    <div className="max-w-[720px]">
      <h1 className="text-3xl font-bold text-[#F5F6F7] mb-4">Финальный проект</h1>
      <p className="text-[#999DA5] mb-6">
        Поздравляем! Ты изучил все основные концепции React. Теперь время применить знания на
        практике — построить полноценный мини-проект, охватывающий весь современный стек React.
      </p>

      <h2 className="text-2xl font-bold text-[#F5F6F7] mt-8 mb-3">
        Техническое задание: Дашборд аналитики
      </h2>
      <p className="text-[#999DA5] mb-4">
        Создай SPA-приложение «Дашборд аналитики» — панель управления с графиками, таблицами и
        аутентификацией.
      </p>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Требования к стеку</h3>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1 mb-4">
        <li><strong className="text-[#F5F6F7]">Next.js 14+ App Router</strong> + TypeScript strict</li>
        <li><strong className="text-[#F5F6F7]">Tailwind CSS</strong> для стилей</li>
        <li><strong className="text-[#F5F6F7]">Recharts</strong> или Nivo для графиков</li>
        <li><strong className="text-[#F5F6F7]">React Hook Form</strong> + Zod для форм и валидации</li>
        <li><strong className="text-[#F5F6F7]">TanStack Query</strong> для работы с API</li>
        <li><strong className="text-[#F5F6F7]">Zustand</strong> или Context + useReducer для состояния</li>
        <li><strong className="text-[#F5F6F7]">next-auth</strong> или моковая аутентификация</li>
      </ul>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Функциональные требования</h3>

      <h4 className="text-lg font-medium text-[#F5F6F7] mt-4 mb-1">1. Аутентификация</h4>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1">
        <li>Страница логина (email + пароль)</li>
        <li>Защищённые роуты (middleware или HOC)</li>
        <li>Сохранение сессии (localStorage мок или next-auth)</li>
        <li>Кнопка выхода</li>
      </ul>

      <h4 className="text-lg font-medium text-[#F5F6F7] mt-4 mb-1">2. Дашборд (главная страница)</h4>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1">
        <li>4 карточки с KPI-метриками (Users, Revenue, Orders, Conversion)</li>
        <li>2 графика: линейный (тренд) и круговой (распределение)</li>
        <li>Данные загружаются асинхронно с индикаторами загрузки</li>
        <li>Обработка ошибок загрузки (retry, error boundary)</li>
      </ul>

      <h4 className="text-lg font-medium text-[#F5F6F7] mt-4 mb-1">3. Список пользователей</h4>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1">
        <li>Таблица с сортировкой и пагинацией</li>
        <li>Поиск с debounce</li>
        <li>Детальная страница пользователя</li>
        <li>Редактирование в модальном окне</li>
      </ul>

      <h4 className="text-lg font-medium text-[#F5F6F7] mt-4 mb-1">4. Форма создания пользователя</h4>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1">
        <li>Валидация всех полей</li>
        <li>Асинхронная отправка с optimistic update</li>
        <li>Обработка серверных ошибок (email занят)</li>
      </ul>

      <h4 className="text-lg font-medium text-[#F5F6F7] mt-4 mb-1">5. Тёмная тема</h4>
      <ul className="list-disc pl-6 text-[#999DA5] space-y-1">
        <li>Переключение темы через Context</li>
        <li>Сохранение выбора в localStorage</li>
      </ul>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Технические требования</h3>
      <ol className="list-decimal pl-6 text-[#999DA5] space-y-1 mb-4">
        <li>Роутинг: файловая маршрутизация Next.js (App Router)</li>
        <li>Состояние сервера: React Query для API-запросов (кеширование, ревалидация)</li>
        <li>Состояние клиента: Zustand для UI-состояния (тема, модальные окна)</li>
        <li>Оптимизация: useMemo/useCallback, React.memo, code splitting (dynamic import)</li>
        <li>Обработка ошибок: Error Boundary, graceful degradation</li>
        <li>Адаптив: корректное отображение на мобильных</li>
        <li>a11y: семантический HTML, управление фокусом в модалках, aria-атрибуты</li>
      </ol>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">API (мок-сервер)</h3>
      <p className="text-[#999DA5] mb-2">Создай API-роуты Next.js (Route Handlers):</p>
      <pre className="bg-[#161618] rounded-md p-4 mb-4 text-sm text-[#F5F6F7] overflow-x-auto">
{`POST   /api/auth/login        — логин { email, password } → { token, user }
GET    /api/auth/me            — текущий пользователь

GET    /api/dashboard/stats    — KPI-метрики
GET    /api/dashboard/trend    — данные для графика тренда

GET    /api/users              — список (query: page, limit, search)
GET    /api/users/:id          — детальная информация
POST   /api/users              — создать
PATCH  /api/users/:id          — обновить
DELETE /api/users/:id          — удалить`}</pre>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Критерии приёмки</h3>
      <ul className="space-y-1 text-[#999DA5]">
        {[
          'Все страницы загружаются без ошибок',
          'Аутентификация работает: неавторизованный пользователь редиректится на логин',
          'Данные загружаются с индикаторами (loading skeleton)',
          'Ошибки API корректно отображаются и обрабатываются',
          'Формы валидируются на клиенте и сервере',
          'Графики отображают данные',
          'Таблица поддерживает сортировку и поиск',
          'Тема переключается и сохраняется',
          'Сборка npm run build проходит без ошибок',
          'Код статически типизирован (TypeScript strict)',
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2">
            <input type="checkbox" className="mt-0.5" readOnly />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Рекомендованное время</h3>
      <p className="text-[#999DA5] mb-4">
        ~1 неделя (40 часов) для сеньор-разработчика, знакомого с React, но не с конкретными
        библиотеками.
      </p>

      <h3 className="text-xl font-semibold text-[#F5F6F7] mt-6 mb-2">Полезные ссылки</h3>
      <ul className="list-disc pl-6 text-[#58C4DC] space-y-1 mb-6">
        <li><a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="hover:underline">Next.js документация</a></li>
        <li><a href="https://tanstack.com/query" target="_blank" rel="noopener noreferrer" className="hover:underline">TanStack Query</a></li>
        <li><a href="https://recharts.org" target="_blank" rel="noopener noreferrer" className="hover:underline">Recharts</a></li>
        <li><a href="https://docs.pmnd.rs/zustand" target="_blank" rel="noopener noreferrer" className="hover:underline">Zustand</a></li>
        <li><a href="https://react-hook-form.com" target="_blank" rel="noopener noreferrer" className="hover:underline">React Hook Form</a></li>
        <li><a href="https://zod.dev" target="_blank" rel="noopener noreferrer" className="hover:underline">Zod</a></li>
      </ul>

      <div className="bg-[#232326] border border-[#58C4DC]/30 rounded-lg p-4 text-sm text-[#999DA5]">
        <em>
          Этот проект охватывает: JSX, компоненты, props, state, события, эффекты, refs, context,
          reducer, кастомные хуки, асинхронные запросы, мемоизацию, роутинг, аутентификацию, работу
          с формами, визуализацию данных и оптимизацию производительности — все ключевые аспекты
          современной React-разработки.
        </em>
      </div>
    </div>
  );
}
