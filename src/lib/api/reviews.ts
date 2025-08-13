/**
 * API сервис для работы с отзывами - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface AddReview {
  category_id: number;
  comment: string;
  rate: number;
  teacher_id: number;
}

interface Review {
  id: number;
  comment: string;
  rate: number;
  user_id: number;
  student_name: string;
  student_surname: string;
  student_avatar: string;
}

interface ReviewResponse {
  reviews: Review[];
}

export class ReviewsApiService {
  /** Получение отзывов о преподавателе */
  async getTeacherReviews(id: string): Promise<Review[]> {
    const response = await apiClient.get<ReviewResponse>(
      `/api/teachers/${id}/reviews`
    );
    return response.reviews;
  }

  /** Создание отзыва о преподавателе */
  async addReview(data: AddReview): Promise<string> {
    return await apiClient.postStatus("/api/review", data);
  }
}

export const reviewsApi = new ReviewsApiService();
