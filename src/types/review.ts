/**
 * Типы для отзывов и рейтингов
 */

import { BaseEntity, EntityId, CreateFormData, PaginatedData } from "./common";

/** Возможные оценки (1-5 звезд) */
export type Rating = 1 | 2 | 3 | 4 | 5;

/** Статусы отзывов */
export type ReviewStatus = "pending" | "approved" | "rejected" | "hidden";

/** Типы отзывов */
export type ReviewType = "lesson" | "teacher" | "platform";

/** Базовый отзыв */
export interface ReviewBase extends BaseEntity {
  /** ID автора отзыва */
  authorId: EntityId;
  /** ID цели отзыва (преподаватель, урок и т.д.) */
  targetId: EntityId;
  /** Тип отзыва */
  type: ReviewType;
  /** Оценка от 1 до 5 */
  rating: Rating;
  /** Текст отзыва */
  comment: string;
  /** Статус отзыва */
  status: ReviewStatus;
  /** Полезен ли отзыв (количество лайков) */
  helpfulCount: number;
  /** Количество жалоб на отзыв */
  reportCount: number;
  /** Ответ на отзыв (от преподавателя или администрации) */
  response?: {
    /** ID автора ответа */
    authorId: EntityId;
    /** Текст ответа */
    text: string;
    /** Дата создания ответа */
    createdAt: string;
  };
}

/** Отзыв о преподавателе */
export interface TeacherReview extends ReviewBase {
  /** Тип отзыва */
  type: "teacher";
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID категории навыка */
  categoryId: EntityId;
  /** ID урока (если отзыв после урока) */
  lessonId?: EntityId;
  /** Информация об авторе отзыва */
  author: {
    /** Имя студента */
    firstName: string;
    /** Фамилия студента */
    lastName: string;
    /** URL аватара */
    avatarUrl?: string;
    /** Скрыть имя (анонимный отзыв) */
    isAnonymous: boolean;
  };
  /** Информация о категории */
  category: {
    /** ID категории */
    id: EntityId;
    /** Название категории */
    name: string;
  };
  /** Детализированные оценки */
  detailedRatings?: {
    /** Качество преподавания */
    teachingQuality: Rating;
    /** Коммуникация */
    communication: Rating;
    /** Пунктуальность */
    punctuality: Rating;
    /** Подготовка к уроку */
    preparation: Rating;
  };
}

/** Отзыв об уроке */
export interface LessonReview extends ReviewBase {
  /** Тип отзыва */
  type: "lesson";
  /** ID урока */
  lessonId: EntityId;
  /** ID преподавателя */
  teacherId: EntityId;
  /** Информация об авторе */
  author: {
    /** Имя */
    firstName: string;
    /** Фамилия */
    lastName: string;
    /** URL аватара */
    avatarUrl?: string;
  };
  /** Информация об уроке */
  lesson: {
    /** Дата урока */
    date: string;
    /** Название категории */
    categoryName: string;
  };
}

/** Данные для создания отзыва о преподавателе */
export interface TeacherReviewCreationData {
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID категории навыка */
  categoryId: EntityId;
  /** ID урока (если есть) */
  lessonId?: EntityId;
  /** Общая оценка */
  rating: Rating;
  /** Текст отзыва */
  comment: string;
  /** Анонимный отзыв */
  isAnonymous?: boolean;
  /** Детализированные оценки */
  detailedRatings?: {
    teachingQuality: Rating;
    communication: Rating;
    punctuality: Rating;
    preparation: Rating;
  };
}

/** Данные для создания отзыва об уроке */
export interface LessonReviewCreationData {
  /** ID урока */
  lessonId: EntityId;
  /** Оценка */
  rating: Rating;
  /** Комментарий */
  comment: string;
}

/** Статистика отзывов */
export interface ReviewStatistics {
  /** Общее количество отзывов */
  totalReviews: number;
  /** Средняя оценка */
  averageRating: number;
  /** Распределение оценок */
  ratingDistribution: {
    /** Количество 5-звездочных отзывов */
    fiveStars: number;
    /** Количество 4-звездочных отзывов */
    fourStars: number;
    /** Количество 3-звездочных отзывов */
    threeStars: number;
    /** Количество 2-звездочных отзывов */
    twoStars: number;
    /** Количество 1-звездочных отзывов */
    oneStar: number;
  };
  /** Процент рекомендаций */
  recommendationRate: number;
}

/** Ответы API */
export interface TeacherReviewsResponse extends PaginatedData<TeacherReview> {
  /** Статистика отзывов */
  statistics: ReviewStatistics;
}

export type LessonReviewsResponse = PaginatedData<LessonReview>;

/** Типы для форм */
export type TeacherReviewFormData = CreateFormData<TeacherReviewCreationData>;
export type LessonReviewFormData = CreateFormData<LessonReviewCreationData>;
