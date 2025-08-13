/**
 * Типы для уроков и расписания
 */

import {
  BaseEntity,
  EntityId,
  CreateFormData,
  UpdateFormData,
  PaginatedData,
} from "./common";

/** Статусы уроков */
export type LessonStatus =
  | "pending" // Ожидает подтверждения
  | "confirmed" // Подтвержден
  | "in_progress" // В процессе
  | "completed" // Завершен
  | "cancelled" // Отменен
  | "no_show"; // Не явился

/** Типы уроков */
export type LessonType = "individual" | "group" | "trial";

/** Длительность урока в минутах */
export type LessonDuration = 30 | 45 | 60 | 90 | 120;

/** Базовая информация об уроке */
export interface BaseLessonInfo extends BaseEntity {
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID студента */
  studentId: EntityId;
  /** ID категории навыка */
  categoryId: EntityId;
  /** Название категории */
  categoryName: string;
  /** Статус урока */
  status: LessonStatus;
  /** Тип урока */
  type: LessonType;
  /** Дата и время урока в формате ISO */
  scheduledAt: string;
  /** Длительность урока в минутах */
  duration: LessonDuration;
  /** Цена урока */
  price: number;
  /** Валюта */
  currency: string;
  /** Заметки к уроку */
  notes?: string;
}

/** Урок с точки зрения студента */
export interface StudentLessonView extends BaseLessonInfo {
  /** Информация о преподавателе */
  teacher: {
    /** Имя преподавателя */
    firstName: string;
    /** Фамилия преподавателя */
    lastName: string;
    /** URL аватара преподавателя */
    avatarUrl?: string;
    /** Рейтинг преподавателя */
    rating: number;
  };
  /** Ссылка на видеозвонок (если урок активен) */
  meetingUrl?: string;
}

/** Урок с точки зрения преподавателя */
export interface TeacherLessonView extends BaseLessonInfo {
  /** Информация о студенте */
  student: {
    /** Имя студента */
    firstName: string;
    /** Фамилия студента */
    lastName: string;
    /** URL аватара студента */
    avatarUrl?: string;
    /** Уровень студента */
    level?: string;
  };
  /** Ссылка на видеозвонок (если урок активен) */
  meetingUrl?: string;
}

/** Данные для создания запроса на урок */
export interface LessonBookingRequest {
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID категории навыка */
  categoryId: EntityId;
  /** ID временного слота */
  scheduleTimeId: EntityId;
  /** Тип урока */
  type: LessonType;
  /** Сообщение преподавателю */
  message?: string;
}

/** Временной слот в расписании */
export interface ScheduleTimeSlot extends BaseEntity {
  /** Дата и время начала в формате ISO */
  startTime: string;
  /** Дата и время окончания в формате ISO */
  endTime: string;
  /** Доступен ли слот для бронирования */
  isAvailable: boolean;
  /** ID преподавателя */
  teacherId: EntityId;
  /** Цена за этот слот */
  price: number;
  /** Валюта */
  currency: string;
}

/** Данные для добавления временного слота */
export interface TimeSlotCreationData {
  /** Дата и время начала в формате ISO */
  startTime: string;
  /** Длительность в минутах */
  duration: LessonDuration;
  /** Цена за урок */
  price: number;
  /** Валюта */
  currency: string;
  /** Повторяющийся слот */
  isRecurring?: boolean;
  /** Паттерн повторения (если повторяющийся) */
  recurrencePattern?: {
    /** Тип повторения */
    type: "daily" | "weekly" | "monthly";
    /** Интервал повторения */
    interval: number;
    /** Дата окончания повторения */
    endDate?: string;
  };
}

/** Статистика уроков */
export interface LessonStatistics {
  /** Общее количество уроков */
  totalLessons: number;
  /** Завершенные уроки */
  completedLessons: number;
  /** Отмененные уроки */
  cancelledLessons: number;
  /** Средняя оценка */
  averageRating: number;
  /** Общий доход (для преподавателей) */
  totalEarnings?: number;
  /** Общие расходы (для студентов) */
  totalSpent?: number;
}

/** Ответы API */
export type StudentLessonsResponse = PaginatedData<StudentLessonView>;
export type TeacherLessonsResponse = PaginatedData<TeacherLessonView>;
export type ScheduleSlotsResponse = PaginatedData<ScheduleTimeSlot>;

/** Типы для форм */
export type LessonBookingFormData = CreateFormData<LessonBookingRequest>;
export type TimeSlotFormData = CreateFormData<TimeSlotCreationData>;
export type LessonUpdateFormData = UpdateFormData<BaseLessonInfo>;
