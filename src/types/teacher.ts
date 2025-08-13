/**
 * Типы для преподавателей и навыков
 */

import {
  BaseEntity,
  EntityId,
  CreateFormData,
  UpdateFormData,
  PaginatedData,
  VerificationStatus,
} from "./common";

/** Статусы преподавателя */
export type TeacherStatus =
  | "active"
  | "inactive"
  | "suspended"
  | "pending_verification";

/** Уровни опыта преподавания */
export type ExperienceLevel =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "expert";

/** Типы сертификатов */
export type CertificationType =
  | "education"
  | "language"
  | "professional"
  | "teaching";

/** Информация о навыке/категории */
export interface SkillCategory extends BaseEntity {
  /** Название категории */
  name: string;
  /** Описание категории */
  description?: string;
  /** Минимальный возраст для обучения */
  minimumAge: number;
  /** Максимальный возраст для обучения */
  maximumAge?: number;
  /** Активна ли категория */
  isActive: boolean;
  /** URL иконки категории */
  iconUrl?: string;
}

/** Навык преподавателя */
export interface TeacherSkillProfile extends BaseEntity {
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID категории навыка */
  categoryId: EntityId;
  /** Информация о категории */
  category: SkillCategory;
  /** Описание навыка и опыта */
  description: string;
  /** Ссылка на видео-презентацию */
  videoUrl?: string;
  /** Уровень опыта в этом навыке */
  experienceLevel: ExperienceLevel;
  /** Средняя оценка по этому навыку */
  averageRating: number;
  /** Количество отзывов */
  reviewsCount: number;
  /** Количество проведенных уроков */
  lessonsCount: number;
  /** Базовая цена за урок */
  basePrice: number;
  /** Валюта */
  currency: string;
  /** Активен ли навык */
  isActive: boolean;
  /** Статус верификации навыка */
  verificationStatus: VerificationStatus;
}

/** Сертификат преподавателя */
export interface TeacherCertificate extends BaseEntity {
  /** ID преподавателя */
  teacherId: EntityId;
  /** Тип сертификата */
  type: CertificationType;
  /** Название сертификата */
  title: string;
  /** Организация, выдавшая сертификат */
  issuingOrganization: string;
  /** Дата получения */
  issuedAt: string;
  /** Дата истечения (если есть) */
  expiresAt?: string;
  /** URL файла сертификата */
  certificateUrl: string;
  /** Статус верификации */
  verificationStatus: VerificationStatus;
}

/** Полный профиль преподавателя */
export interface TeacherProfile extends BaseEntity {
  /** ID пользователя */
  userId: EntityId;
  /** Имя */
  firstName: string;
  /** Фамилия */
  lastName: string;
  /** Email */
  email: string;
  /** Дата рождения */
  birthDate: string;
  /** URL аватара */
  avatarUrl?: string;
  /** Дата регистрации как преподаватель */
  teacherSince: string;
  /** Статус преподавателя */
  status: TeacherStatus;
  /** Краткое описание */
  bio?: string;
  /** Языки преподавания */
  languages: string[];
  /** Часовой пояс */
  timezone: string;
  /** Статистика */
  statistics: {
    /** Общее количество студентов */
    totalStudents: number;
    /** Завершенные уроки */
    completedLessons: number;
    /** Средняя оценка */
    averageRating: number;
    /** Общее количество отзывов */
    totalReviews: number;
    /** Общий доход */
    totalEarnings: number;
    /** Процент отмен */
    cancellationRate: number;
  };
  /** Навыки преподавателя */
  skills: TeacherSkillProfile[];
  /** Сертификаты */
  certificates: TeacherCertificate[];
}

/** Публичный профиль преподавателя (для студентов) */
export interface PublicTeacherProfile {
  /** ID преподавателя */
  id: EntityId;
  /** Имя */
  firstName: string;
  /** Фамилия */
  lastName: string;
  /** URL аватара */
  avatarUrl?: string;
  /** Краткое описание */
  bio?: string;
  /** Языки преподавания */
  languages: string[];
  /** Часовой пояс */
  timezone: string;
  /** Дата начала преподавания */
  teacherSince: string;
  /** Публичная статистика */
  statistics: {
    /** Завершенные уроки */
    completedLessons: number;
    /** Средняя оценка */
    averageRating: number;
    /** Общее количество отзывов */
    totalReviews: number;
  };
  /** Активные навыки */
  skills: Array<{
    /** ID навыка */
    id: EntityId;
    /** Категория */
    category: SkillCategory;
    /** Описание */
    description: string;
    /** Ссылка на видео */
    videoUrl?: string;
    /** Уровень опыта */
    experienceLevel: ExperienceLevel;
    /** Средняя оценка */
    averageRating: number;
    /** Количество отзывов */
    reviewsCount: number;
    /** Базовая цена */
    basePrice: number;
    /** Валюта */
    currency: string;
  }>;
}

/** Данные для создания навыка */
export interface SkillCreationData {
  /** ID категории */
  categoryId: EntityId;
  /** Описание навыка */
  description: string;
  /** Ссылка на видео-презентацию */
  videoUrl?: string;
  /** Уровень опыта */
  experienceLevel: ExperienceLevel;
  /** Базовая цена за урок */
  basePrice: number;
  /** Валюта */
  currency: string;
}

/** Данные для создания временного слота */
export interface TimeSlotCreationData {
  /** Дата и время в формате ISO */
  startTime: string;
  /** Длительность в минутах */
  duration: number;
  /** Цена за этот слот */
  price: number;
  /** Валюта */
  currency: string;
}

/** Ответы API */
export type TeachersListResponse = PaginatedData<PublicTeacherProfile>;
export type SkillCategoriesResponse = PaginatedData<SkillCategory>;

/** Типы для форм */
export type SkillCreationFormData = CreateFormData<SkillCreationData>;
export type TimeSlotFormData = CreateFormData<TimeSlotCreationData>;
export type TeacherProfileUpdateFormData = UpdateFormData<TeacherProfile>;
