/**
 * API сервис для работы с пользователями - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface UserProfile {
  id: number;
  email: string;
  name: string;
  surname: string;
  birthdate: string;
  avatar: string;
  count_of_teachers: number;
  waiting_lessons: number;
  verification_lessons: number;
  finished_lessons: number;
  registration_date: Date;
  is_teacher: boolean;
}

export class UsersApiService {
  /** Получение профиля текущего пользователя */
  async getUserProfile(): Promise<UserProfile> {
    return await apiClient.get<UserProfile>("/api/user/profile");
  }

  /** Получение профиля пользователя по ID */
  async getUserProfileById(id: string | number): Promise<UserProfile> {
    return await apiClient.get<UserProfile>(`/api/users/${id}/profile`);
  }

  /** Обновление профиля пользователя */
  async updateProfile(data: {
    name: string;
    surname: string;
    birthdate: string;
    avatar?: string;
  }): Promise<string> {
    return await apiClient.postStatus("/api/user/profile", data);
  }

  /** Получение аватара по ID */
  async getAvatar(avatarId: string): Promise<ArrayBuffer> {
    return await apiClient.downloadFile(`/api/image?filename=${avatarId}`, {
      headers: { Accept: "image/*" },
    });
  }

  /** Проверка, является ли пользователь администратором */
  async getIsAdmin(): Promise<boolean> {
    return await apiClient.get<boolean>("/api/user/is-admin");
  }
}

export const usersApi = new UsersApiService();
