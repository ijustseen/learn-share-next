/**
 * API сервис для работы с уроками - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface LessonRequestData {
  teacher_id: number;
  category_id: number;
  schedule_time_id: number;
}

interface TeacherLesson {
  lesson_id: number;
  student_id: number;
  student_name: string;
  student_surname: string;
  student_avatar: string;
  category_id: number;
  category_name: string;
  status: string;
  datetime: Date;
}

interface Lesson {
  lesson_id: number;
  teacher_id: number;
  teacher_name: string;
  teacher_surname: string;
  teacher_avatar: string;
  category_id: number;
  category_name: string;
  status: string;
  datetime: Date;
}

interface TeacherLessonResponse {
  lessons: TeacherLesson[];
}

interface LessonResponse {
  lessons: Lesson[];
}

export class LessonsApiService {
  /** Получение уроков студента */
  async getLessons(): Promise<Lesson[]> {
    const response = await apiClient.get<LessonResponse>(
      "/api/student/lessons"
    );
    return response.lessons;
  }

  /** Получение уроков преподавателя */
  async getTeacherLessons(): Promise<TeacherLesson[]> {
    const response = await apiClient.get<TeacherLessonResponse>(
      "/api/teacher/lessons"
    );
    return response.lessons;
  }

  /** Бронирование урока */
  async lessonRequest(data: LessonRequestData): Promise<string> {
    return await apiClient.postStatus("/api/lesson", data);
  }

  /** Подтверждение урока (преподавателем) */
  async lessonApprove(id: number): Promise<string> {
    return await apiClient.putStatus(`/api/lessons/${id}/approve`);
  }

  /** Отмена урока */
  async lessonCancel(id: number): Promise<string> {
    return await apiClient.putStatus(`/api/lessons/${id}/cancel`);
  }

  /** Начало урока */
  async lessonStart(id: number): Promise<string> {
    return await apiClient.putStatus(`/api/lessons/${id}/start`);
  }

  /** Завершение урока */
  async lessonFinish(id: number): Promise<string> {
    return await apiClient.putStatus(`/api/lessons/${id}/finish`);
  }

  /** Получение токена для присоединения к уроку */
  async getLessonToken(id: number): Promise<string> {
    const response = await apiClient.get<{ token: string }>(
      `/api/lessons/${id}/join`
    );
    return response.token;
  }

  /** Получение токена комнаты (алиас для совместимости) */
  async getRoomToken(lessonId: string | number): Promise<{ token: string }> {
    try {
      const response = await apiClient.get<{ token: string }>(
        `/api/lessons/${lessonId}/join`
      );
      return { token: response.token };
    } catch (error) {
      console.error("Error getting room token:", error);
      throw error;
    }
  }
}

export const lessonsApi = new LessonsApiService();
