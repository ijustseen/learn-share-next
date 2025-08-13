/**
 * Общие типы и утилиты для всего приложения
 */

/** Универсальный тип для идентификаторов */
export type EntityId = string | number;

/** Временные метки для отслеживания создания и обновления */
export interface TimestampFields {
  /** Дата и время создания записи в формате ISO */
  createdAt: string;
  /** Дата и время последнего обновления в формате ISO */
  updatedAt: string;
}

/** Базовая сущность с идентификатором и временными метками */
export interface BaseEntity extends TimestampFields {
  /** Уникальный идентификатор сущности */
  id: EntityId;
}

/** Делает указанные поля опциональными */
export type MakeOptional<T, K extends keyof T> = Omit<T, K> &
  Partial<Pick<T, K>>;

/** Делает указанные поля обязательными */
export type MakeRequired<T, K extends keyof T> = T &
  globalThis.Required<Pick<T, K>>;

/** Исключает чувствительные данные из типа */
export type PublicProfile<T> = Omit<
  T,
  "password" | "token" | "email" | "privateData"
>;

/** Тип для данных формы (без системных полей) */
export type CreateFormData<T> = Omit<T, "id" | "createdAt" | "updatedAt">;

/** Тип для обновления сущности (все поля опциональны кроме системных) */
export type UpdateFormData<T> = Partial<
  Omit<T, "id" | "createdAt" | "updatedAt">
>;

/** Состояния загрузки данных */
export type AsyncOperationState = "idle" | "loading" | "success" | "error";

/** Поддерживаемые языки интерфейса */
export type SupportedLanguage = "ru" | "en" | "es" | "fr" | "de";

/** Темы оформления */
export type AppTheme = "light" | "dark" | "system";

/** Статусы верификации */
export type VerificationStatus = "pending" | "verified" | "rejected";

/** Уровни доступа в системе */
export type AccessLevel = "guest" | "user" | "teacher" | "admin" | "superadmin";

/** Generic тип для пагинированных данных */
export interface PaginatedData<T> {
  /** Массив элементов текущей страницы */
  items: T[];
  /** Информация о пагинации */
  pagination: {
    /** Текущая страница */
    currentPage: number;
    /** Размер страницы */
    pageSize: number;
    /** Общее количество элементов */
    totalItems: number;
    /** Общее количество страниц */
    totalPages: number;
    /** Есть ли следующая страница */
    hasNext: boolean;
    /** Есть ли предыдущая страница */
    hasPrevious: boolean;
  };
}

/** Generic тип для результата операции */
export interface OperationResult<T = void, E = string> {
  /** Успешность операции */
  success: boolean;
  /** Данные при успешной операции */
  data?: T;
  /** Ошибка при неуспешной операции */
  error?: E;
  /** Дополнительное сообщение */
  message?: string;
}
