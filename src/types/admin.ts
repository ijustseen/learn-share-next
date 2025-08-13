/**
 * Типы для административной панели
 */

import {
  BaseEntity,
  EntityId,
  CreateFormData,
  PaginatedData,
  AccessLevel,
} from "./common";

/** Статусы жалоб */
export type ComplaintStatus =
  | "pending"
  | "investigating"
  | "resolved"
  | "rejected"
  | "escalated";

/** Типы жалоб */
export type ComplaintType =
  | "inappropriate_behavior"
  | "poor_teaching_quality"
  | "technical_issues"
  | "payment_dispute"
  | "spam"
  | "harassment"
  | "other";

/** Приоритеты жалоб */
export type ComplaintPriority = "low" | "medium" | "high" | "critical";

/** Действия администратора */
export type AdminAction =
  | "user_warning"
  | "user_suspension"
  | "user_ban"
  | "content_removal"
  | "refund_issued"
  | "account_verification"
  | "skill_approval"
  | "skill_rejection";

/** Жалоба */
export interface ComplaintRecord extends BaseEntity {
  /** Уникальный номер жалобы */
  complaintNumber: string;
  /** ID пользователя, подавшего жалобу */
  complainantId: EntityId;
  /** ID пользователя, на которого жалуются */
  reportedUserId: EntityId;
  /** Тип жалобы */
  type: ComplaintType;
  /** Приоритет */
  priority: ComplaintPriority;
  /** Краткое описание */
  title: string;
  /** Подробное описание */
  description: string;
  /** Статус жалобы */
  status: ComplaintStatus;
  /** ID администратора, обрабатывающего жалобу */
  assignedAdminId?: EntityId;
  /** Дата последнего обновления */
  lastUpdatedAt: string;
  /** Дата разрешения */
  resolvedAt?: string;
  /** Комментарий администратора */
  adminComment?: string;
  /** Приложенные файлы */
  attachments: string[];

  /** Информация о подавшем жалобу */
  complainant: {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
  };

  /** Информация о пользователе, на которого жалуются */
  reportedUser: {
    firstName: string;
    lastName: string;
    email: string;
    avatarUrl?: string;
    role: AccessLevel;
  };

  /** Назначенный администратор */
  assignedAdmin?: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

/** Данные для создания жалобы */
export interface ComplaintCreationData {
  /** ID пользователя, на которого жалуются */
  reportedUserId: EntityId;
  /** Тип жалобы */
  type: ComplaintType;
  /** Краткое описание */
  title: string;
  /** Подробное описание */
  description: string;
  /** Приложенные файлы */
  attachments?: File[];
}

/** Данные для обновления жалобы администратором */
export interface ComplaintUpdateData {
  /** Новый статус */
  status?: ComplaintStatus;
  /** Новый приоритет */
  priority?: ComplaintPriority;
  /** Назначить администратора */
  assignedAdminId?: EntityId;
  /** Комментарий администратора */
  adminComment?: string;
}

/** Преподаватель в админ панели */
export interface AdminTeacherView extends BaseEntity {
  /** ID пользователя */
  userId: EntityId;
  /** Имя */
  firstName: string;
  /** Фамилия */
  lastName: string;
  /** Email */
  email: string;
  /** URL аватара */
  avatarUrl?: string;
  /** Статус аккаунта */
  accountStatus: "active" | "suspended" | "banned";
  /** Дата регистрации */
  registeredAt: string;
  /** Статистика */
  statistics: {
    /** Активные навыки */
    activeSkills: number;
    /** Завершенные уроки */
    completedLessons: number;
    /** Средняя оценка */
    averageRating: number;
    /** Общий доход */
    totalEarnings: number;
    /** Количество жалоб */
    complaintsCount: number;
  };
}

/** Навык преподавателя в админ панели */
export interface AdminTeacherSkillView extends BaseEntity {
  /** ID преподавателя */
  teacherId: EntityId;
  /** ID категории */
  categoryId: EntityId;
  /** Название категории */
  categoryName: string;
  /** Описание навыка */
  description: string;
  /** Ссылка на видео */
  videoUrl?: string;
  /** Средняя оценка */
  averageRating: number;
  /** Количество отзывов */
  reviewsCount: number;
  /** Количество уроков */
  lessonsCount: number;
  /** Базовая цена */
  basePrice: number;
  /** Валюта */
  currency: string;
  /** Активен ли навык */
  isActive: boolean;
  /** Статус верификации */
  verificationStatus: "pending" | "verified" | "rejected";
  /** Дата создания */
  createdAt: string;
  /** Дата последнего обновления */
  updatedAt: string;
}

/** Статистика платформы */
export interface PlatformStatistics {
  /** Общая статистика пользователей */
  users: {
    /** Общее количество пользователей */
    total: number;
    /** Активные пользователи */
    active: number;
    /** Новые пользователи за период */
    newThisMonth: number;
    /** Студенты */
    students: number;
    /** Преподаватели */
    teachers: number;
  };

  /** Статистика уроков */
  lessons: {
    /** Общее количество уроков */
    total: number;
    /** Завершенные уроки */
    completed: number;
    /** Уроки в этом месяце */
    thisMonth: number;
    /** Средняя оценка уроков */
    averageRating: number;
  };

  /** Финансовая статистика */
  financial: {
    /** Общий оборот */
    totalRevenue: number;
    /** Доход в этом месяце */
    monthlyRevenue: number;
    /** Комиссия платформы */
    platformCommission: number;
    /** Средняя цена урока */
    averageLessonPrice: number;
  };

  /** Статистика жалоб */
  complaints: {
    /** Общее количество жалоб */
    total: number;
    /** Активные жалобы */
    pending: number;
    /** Разрешенные жалобы */
    resolved: number;
    /** Среднее время разрешения (в часах) */
    averageResolutionTime: number;
  };
}

/** Лог действий администратора */
export interface AdminActionLog extends BaseEntity {
  /** ID администратора */
  adminId: EntityId;
  /** Тип действия */
  action: AdminAction;
  /** ID цели действия */
  targetId: EntityId;
  /** Тип цели */
  targetType: "user" | "lesson" | "skill" | "complaint" | "review";
  /** Описание действия */
  description: string;
  /** Дополнительные данные */
  metadata?: Record<string, unknown>;
  /** IP адрес администратора */
  ipAddress: string;
  /** User Agent */
  userAgent: string;

  /** Информация об администраторе */
  admin: {
    firstName: string;
    lastName: string;
    email: string;
  };
}

/** Ответы API */
export type ComplaintsListResponse = PaginatedData<ComplaintRecord>;
export type AdminTeachersListResponse = PaginatedData<AdminTeacherView>;
export type AdminSkillsListResponse = PaginatedData<AdminTeacherSkillView>;
export type AdminActionLogsResponse = PaginatedData<AdminActionLog>;

/** Типы для форм */
export type ComplaintFormData = CreateFormData<ComplaintCreationData>;
export type ComplaintUpdateFormData = CreateFormData<ComplaintUpdateData>;
