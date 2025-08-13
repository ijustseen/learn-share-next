/**
 * API сервис для работы с преподавателями - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface Category {
  id: number;
  min_age: number;
  name: string;
}

interface CategoriesResponse {
  categories: Category[];
}

interface DateTime {
  datetime: Date;
  is_available: boolean;
  schedule_time_id: number;
}

interface TimesResponse {
  datetimes: DateTime[];
}

interface TeacherProfile {
  avatar: string;
  user_id: number;
  teacher_id: number;
  registration_date: Date;
  email: string;
  name: string;
  surname: string;
  birthdate: string;
  finished_lessons: number;
  count_of_students: number;
  common_reviews_count: number;
  common_rate: number;
  skills: TeacherSkill[];
  earnings?: number;
}

interface TeacherSkill {
  about: string;
  category_id: number;
  category_name: string;
  rate: number;
  skill_id: number;
  video_card_link: string;
}

interface TeachersResponse {
  teachers: TeacherProfile[];
}

interface AddSkillData {
  about: string;
  video_card_link: string;
  category_id: number;
}

interface AddTimeData {
  datetime: Date;
}

export class TeachersApiService {
  /** Получение списка преподавателей */
  async getTeachers(params?: {
    is_mine?: boolean;
    category?: string;
  }): Promise<TeacherProfile[]> {
    const queryParams = new URLSearchParams();
    if (params?.is_mine) {
      queryParams.append("is_mine", "true");
    }
    if (params?.category && params.category !== "") {
      queryParams.append("category", params.category);
    }

    const response = await apiClient.get<TeachersResponse>(
      `/api/teachers?${queryParams.toString()}`
    );
    return response.teachers || [];
  }

  /** Получение профиля преподавателя по ID */
  async getTeacherById(id: string): Promise<TeacherProfile> {
    return await apiClient.get<TeacherProfile>(`/api/teachers/${id}`);
  }

  /** Получение полного профиля преподавателя (для самого преподавателя) */
  async getTeacherProfile(): Promise<TeacherProfile> {
    return await apiClient.get<TeacherProfile>("/api/teacher");
  }

  /** Получение категорий навыков */
  async getCategories(): Promise<Category[]> {
    const response = await apiClient.get<CategoriesResponse>("/api/categories");
    return response.categories;
  }

  /** Добавление навыка преподавателю */
  async addSkill(data: AddSkillData): Promise<string> {
    return await apiClient.postStatus("/api/teacher/skill", data);
  }

  /** Получение расписания преподавателя */
  async getTime(): Promise<DateTime[]> {
    const response = await apiClient.get<TimesResponse>(
      "/api/teacher/schedule"
    );
    return response.datetimes;
  }

  /** Получение расписания преподавателя по ID */
  async getTimeById(id: string): Promise<DateTime[]> {
    const response = await apiClient.get<TimesResponse>(
      `/api/teachers/${id}/schedule`
    );
    return response.datetimes;
  }

  /** Добавление временного слота в расписание */
  async addTime(data: AddTimeData): Promise<string> {
    return await apiClient.postStatus("/api/teacher/schedule", data);
  }
}

export const teachersApi = new TeachersApiService();
