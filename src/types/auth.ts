/**
 * Типы для аутентификации и авторизации
 */

import { BaseEntity, CreateFormData, OperationResult } from "./common";

/** Роли пользователей в системе */
export type UserRole = "student" | "teacher" | "admin" | "superadmin";

/** Статусы аутентификации */
export type AuthenticationStatus =
  | "authenticated"
  | "unauthenticated"
  | "loading";

/** Провайдеры OAuth */
export type OAuthProvider = "google" | "facebook" | "github" | "apple";

/** Данные для входа в систему */
export interface LoginCredentials {
  /** Email адрес пользователя */
  email: string;
  /** Пароль пользователя */
  password: string;
  /** Запомнить пользователя */
  rememberMe?: boolean;
}

/** Данные для регистрации нового пользователя */
export interface UserRegistrationData extends LoginCredentials {
  /** Имя пользователя */
  firstName: string;
  /** Фамилия пользователя */
  lastName: string;
  /** Дата рождения в формате ISO */
  birthDate: string;
  /** Согласие с условиями использования */
  acceptTerms: boolean;
  /** Согласие на получение уведомлений */
  acceptNotifications?: boolean;
}

/** Токены аутентификации */
export interface AuthTokens {
  /** JWT токен доступа */
  accessToken: string;
  /** Токен для обновления доступа */
  refreshToken: string;
  /** Время истечения токена доступа в секундах */
  expiresIn: number;
  /** Тип токена */
  tokenType: "Bearer";
}

/** Ответ при успешной аутентификации */
export interface AuthenticationResponse extends OperationResult<AuthTokens> {
  /** Информация о пользователе */
  user: AuthenticatedUser;
}

/** Данные аутентифицированного пользователя */
export interface AuthenticatedUser extends BaseEntity {
  /** Email адрес */
  email: string;
  /** Имя пользователя */
  firstName: string;
  /** Фамилия пользователя */
  lastName: string;
  /** URL аватара */
  avatarUrl?: string;
  /** Роль пользователя */
  role: UserRole;
  /** Подтвержден ли email */
  isEmailVerified: boolean;
  /** Активен ли аккаунт */
  isActive: boolean;
}

/** Данные для восстановления пароля */
export interface PasswordResetRequest {
  /** Email для восстановления */
  email: string;
}

/** Данные для установки нового пароля */
export interface PasswordResetConfirmation {
  /** Токен восстановления */
  resetToken: string;
  /** Новый пароль */
  newPassword: string;
  /** Подтверждение нового пароля */
  confirmPassword: string;
}

/** Данные для смены пароля */
export interface PasswordChangeRequest {
  /** Текущий пароль */
  currentPassword: string;
  /** Новый пароль */
  newPassword: string;
  /** Подтверждение нового пароля */
  confirmPassword: string;
}

/** Данные для OAuth аутентификации */
export interface OAuthAuthenticationRequest {
  /** Провайдер OAuth */
  provider: OAuthProvider;
  /** Код авторизации */
  authorizationCode: string;
  /** URL для редиректа */
  redirectUri?: string;
}

/** Типы для форм */
export type LoginFormData = CreateFormData<LoginCredentials>;
export type RegistrationFormData = CreateFormData<UserRegistrationData>;
export type PasswordResetFormData = CreateFormData<PasswordResetRequest>;
export type PasswordChangeFormData = CreateFormData<PasswordChangeRequest>;
