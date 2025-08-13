/**
 * API сервис для аутентификации - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface LoginData {
  email: string;
  password: string;
}

interface SignUpData {
  name: string;
  surname: string;
  email: string;
  password: string;
  birthdate: string; // ISO string format
  avatar?: string; // base64 encoded image
}

interface LoginResponse {
  token: string;
}

export class AuthApiService {
  /** Вход в систему */
  async login(credentials: LoginData): Promise<LoginResponse> {
    return await apiClient.post<LoginResponse>("/api/auth/login", credentials);
  }

  /** Регистрация нового пользователя */
  async signUp(userData: SignUpData): Promise<LoginResponse> {
    return await apiClient.post<LoginResponse>("/api/auth/signup", userData);
  }

  /** Выход из системы (локальный) */
  logout(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem("userToken");
    }
  }
}

export const authApi = new AuthApiService();
