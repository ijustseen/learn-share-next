# Архитектура страниц

## Принципы разработки страниц

### 1. Серверные компоненты по умолчанию

Все страницы должны быть серверными компонентами для:

- Лучшей производительности
- SEO оптимизации
- Безопасности API и данных
- Уменьшения размера бандла

### 2. Клиентские компоненты внутри

Используйте клиентские компоненты ('use client') только когда необходимо:

- Интерактивность (onClick, onChange и т.д.)
- Хуки React (useState, useEffect и т.д.)
- Браузерные API

### 3. Обязательное использование Suspense

Для лучшей адаптивности и UX оборачивайте асинхронные компоненты в Suspense:

```tsx
import { Suspense } from "react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function Page() {
  return (
    <div>
      <Suspense fallback={<LoadingSpinner />}>
        <AsyncComponent />
      </Suspense>
    </div>
  );
}
```

### 4. Структура страницы

```tsx
// page.tsx - серверный компонент
export default async function PageName() {
  // Получение данных на сервере
  const data = await fetchData();

  return (
    <div>
      <Suspense fallback={<Loading />}>
        <ClientComponent data={data} />
      </Suspense>
    </div>
  );
}

// loading.tsx - компонент загрузки
export default function Loading() {
  return <div>Загрузка...</div>;
}

// error.tsx - компонент ошибки
export default function Error() {
  return <div>Произошла ошибка</div>;
}
```

## Список страниц

- `/` - главная страница
- `/about` - о нас
- `/admin` - админ панель
- `/auth` - аутентификация
- `/book` - бронирование
- `/chats` - чаты
- `/teaching` - преподавание
- `/add-skill` - добавление навыка
- `/add-slot` - добавление слота
- `/requests` - запросы
- `/analytics` - аналитика
- `/dashboard` - дашборд
- `/lessons/[lessonToken]` - урок по токену
- `/privacy` - политика конфиденциальности
- `/settings` - настройки
- `/support` - поддержка
- `/teachers/[teacherId]` - профиль преподавателя
- `/terms` - условия использования
- `/users/[userId]` - профиль пользователя
