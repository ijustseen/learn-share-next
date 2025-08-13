/**
 * Типы для пользователей и профилей
 */

/** Профиль пользователя */
export interface UserProfile {
  id: number;
  email: string;
  name: string;
  surname: string;
  birthdate: string; // TODO: изменить на ISO string формат
  avatar: string;
  count_of_teachers: number; // TODO: переименовать в teachersCount
  waiting_lessons: number; // TODO: переименовать в waitingLessons
  verification_lessons: number; // TODO: переименовать в verificationLessons
  finished_lessons: number; // TODO: переименовать в finishedLessons
  registration_date: Date; // TODO: изменить на ISO string
  is_teacher: boolean; // TODO: переименовать в isTeacher
}

// TODO: Улучшения для user.ts:
// - Создать отдельные типы для публичного и приватного профиля
// - Добавить enum для статусов пользователя
// - Унифицировать именование полей (camelCase)
// - Добавить типы для настроек пользователя
// - Создать базовый интерфейс User с общими полями
