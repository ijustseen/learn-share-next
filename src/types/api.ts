/**
 * Типы для API запросов и ответов
 */

import { PaginatedData, OperationResult } from "./common";

/** HTTP методы */
export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "DELETE"
  | "PATCH"
  | "OPTIONS"
  | "HEAD";

/** HTTP статус коды */
export type HttpStatusCode =
  | 200 // OK
  | 201 // Created
  | 204 // No Content
  | 400 // Bad Request
  | 401 // Unauthorized
  | 403 // Forbidden
  | 404 // Not Found
  | 409 // Conflict
  | 422 // Unprocessable Entity
  | 429 // Too Many Requests
  | 500 // Internal Server Error
  | 502 // Bad Gateway
  | 503; // Service Unavailable

/** Типы контента */
export type ContentType =
  | "application/json"
  | "application/x-www-form-urlencoded"
  | "multipart/form-data"
  | "text/plain"
  | "text/html";

/** Базовый ответ API */
export interface ApiResponse<TData = unknown> {
  /** Успешность запроса */
  success: boolean;
  /** Данные ответа */
  data: TData;
  /** Сообщение (обычно при ошибках) */
  message?: string;
  /** Временная метка ответа */
  timestamp: string;
  /** ID запроса для отслеживания */
  requestId: string;
}

/** Ошибка API */
export interface ApiError {
  /** Код ошибки */
  code: string;
  /** Сообщение об ошибке */
  message: string;
  /** Подробности ошибки */
  details?: Record<string, unknown>;
  /** Поле, вызвавшее ошибку (для ошибок валидации) */
  field?: string;
  /** Стек ошибки (только в development) */
  stack?: string;
}

/** Ответ с ошибкой */
export interface ApiErrorResponse {
  /** Успешность запроса */
  success: false;
  /** Основная ошибка */
  error: ApiError;
  /** Дополнительные ошибки */
  errors?: ApiError[];
  /** Временная метка ответа */
  timestamp: string;
  /** ID запроса для отслеживания */
  requestId: string;
}

/** Ошибки валидации */
export interface ValidationError extends ApiError {
  /** Поле с ошибкой */
  field: string;
  /** Переданное значение */
  value: unknown;
  /** Правила валидации, которые не прошли */
  constraints: string[];
}

/** Ответ с ошибками валидации */
export interface ValidationErrorResponse extends ApiErrorResponse {
  /** Ошибки валидации */
  validationErrors: ValidationError[];
}

/** Параметры пагинации для запросов */
export interface PaginationParams {
  /** Номер страницы (начиная с 1) */
  page?: number;
  /** Размер страницы */
  limit?: number;
  /** Поле для сортировки */
  sortBy?: string;
  /** Направление сортировки */
  sortOrder?: "asc" | "desc";
}

/** Параметры фильтрации */
export interface FilterParams {
  /** Поисковый запрос */
  search?: string;
  /** Фильтры по полям */
  filters?: Record<string, unknown>;
  /** Диапазон дат */
  dateRange?: {
    /** Дата начала */
    from: string;
    /** Дата окончания */
    to: string;
  };
}

/** Параметры запроса списка */
export type ListRequestParams = PaginationParams & FilterParams;

/** Generic ответ для списков */
export type ListResponse<T> = ApiResponse<PaginatedData<T>>;

/** Конфигурация запроса */
export interface RequestConfig {
  /** HTTP метод */
  method: HttpMethod;
  /** URL запроса */
  url: string;
  /** Заголовки */
  headers?: Record<string, string>;
  /** Параметры запроса */
  params?: Record<string, unknown>;
  /** Тело запроса */
  data?: unknown;
  /** Таймаут в миллисекундах */
  timeout?: number;
  /** Повторить запрос при ошибке */
  retry?: boolean;
  /** Количество попыток */
  retryCount?: number;
}

/** Состояние загрузки */
export interface LoadingState<T = unknown> {
  /** Загружается ли */
  isLoading: boolean;
  /** Данные */
  data?: T;
  /** Ошибка */
  error?: ApiError;
  /** Последнее обновление */
  lastUpdated?: string;
}

/** WebSocket сообщение */
export interface WebSocketMessage<T = unknown> {
  /** Тип сообщения */
  type: string;
  /** Данные сообщения */
  payload: T;
  /** ID сообщения */
  id: string;
  /** Временная метка */
  timestamp: string;
}

/** Типы WebSocket событий */
export type WebSocketEventType =
  | "lesson_started"
  | "lesson_ended"
  | "message_received"
  | "user_online"
  | "user_offline"
  | "notification"
  | "system_update";

/** WebSocket событие */
export interface WebSocketEvent<T = unknown> extends WebSocketMessage<T> {
  /** Тип события */
  type: WebSocketEventType;
}

/** Конфигурация загрузки файлов */
export interface FileUploadConfig {
  /** Максимальный размер файла в байтах */
  maxSize: number;
  /** Разрешенные типы файлов */
  allowedTypes: string[];
  /** Множественная загрузка */
  multiple?: boolean;
  /** Сжимать изображения */
  compress?: boolean;
}

/** Результат загрузки файла */
export interface FileUploadResult {
  /** URL загруженного файла */
  url: string;
  /** Имя файла */
  filename: string;
  /** Размер файла */
  size: number;
  /** MIME тип */
  mimeType: string;
  /** Хеш файла */
  hash?: string;
}

/** Utility типы для API */
export type ApiSuccessResponse<T> = ApiResponse<T>;
export type ApiListResponse<T> = ListResponse<T>;
export type ApiOperationResult<T> = OperationResult<T, ApiError>;

// Экспорт OperationResult из common для обратной совместимости
export type { OperationResult } from "./common";
