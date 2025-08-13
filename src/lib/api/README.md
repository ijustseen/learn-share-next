# API Сервисы

Современная архитектура API клиента с типобезопасностью и удобным интерфейсом.

## Структура

- `client.ts` - HTTP клиент с перехватчиками и обработкой ошибок
- `auth.ts` - Аутентификация и авторизация
- `users.ts` - Управление пользователями
- `teachers.ts` - Работа с преподавателями
- `lessons.ts` - Управление уроками
- `reviews.ts` - Система отзывов
- `admin.ts` - Административная панель
- `index.ts` - Объединенный экспорт

## Использование

### Базовое использование

```typescript
import { api } from "@/lib/api";

// Вход в систему
const authResult = await api.auth.login({
  email: "user@example.com",
  password: "password123",
});

// Получение списка преподавателей
const teachers = await api.teachers.getTeachers({
  page: 1,
  limit: 10,
  categoryId: 1,
});

// Бронирование урока
const lesson = await api.lessons.bookLesson({
  teacherId: 123,
  categoryId: 1,
  scheduleTimeId: 456,
  type: "individual",
});
```

### Использование отдельных сервисов

```typescript
import { authApi, teachersApi } from "@/lib/api";

const user = await authApi.getCurrentUser();
const teacherProfile = await teachersApi.getMyTeacherProfile();
```

### Обработка ошибок

```typescript
import { api } from "@/lib/api";
import { ApiError } from "@/types/api";

try {
  const result = await api.auth.login(credentials);
  // Успешный вход
} catch (error) {
  const apiError = error as ApiError;
  console.error("Ошибка входа:", apiError.message);

  if (apiError.code === "INVALID_CREDENTIALS") {
    // Неверные учетные данные
  }
}
```

## Особенности

### Автоматическая авторизация

Токен автоматически добавляется к запросам и обновляется при необходимости.

### Типобезопасность

Все методы полностью типизированы с использованием TypeScript.

### Обработка ошибок

Централизованная обработка ошибок с трансформацией в стандартный формат.

### Перехватчики

- Автоматическое добавление токена авторизации
- Обработка истечения токена
- Логирование запросов (в development режиме)

### Загрузка файлов

Встроенная поддержка загрузки файлов с прогрессом.

```typescript
// Загрузка аватара
const result = await api.users.uploadAvatar(file);

// Загрузка сертификатов преподавателя
const teacherResult = await api.teachers.applyToBeTeacher({
  bio: "Опытный преподаватель",
  languages: ["ru", "en"],
  timezone: "Europe/Moscow",
  certificates: [file1, file2],
});
```

### Пагинация

Все списочные методы поддерживают пагинацию.

```typescript
const teachers = await api.teachers.getTeachers({
  page: 1,
  limit: 20,
  sortBy: "rating",
  sortOrder: "desc",
});

console.log(teachers.pagination.totalPages);
```

## Конфигурация

API клиент настраивается через переменные окружения:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

## Расширение

Для добавления новых методов:

1. Добавьте типы в соответствующий файл в `src/types/`
2. Создайте метод в соответствующем сервисе
3. Экспортируйте в `index.ts`

```typescript
// В teachers.ts
async getTeacherCertificates(teacherId: EntityId): Promise<Certificate[]> {
  const response = await apiClient.get<Certificate[]>(
    `/api/teachers/${teacherId}/certificates`
  );
  return response.data;
}
```
