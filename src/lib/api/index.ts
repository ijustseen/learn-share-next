/**
 * Главный API модуль - экспорт всех сервисов
 */

// Импорты для использования в объектах
import { apiClient } from "./client";
import { authApi } from "./auth";
import { usersApi } from "./users";
import { teachersApi } from "./teachers";
import { lessonsApi } from "./lessons";
import { reviewsApi } from "./reviews";
import { adminApi } from "./admin";

// Экспорт клиента
export { apiClient, createApiClient } from "./client";

// Экспорт сервисов
export { authApi } from "./auth";
export { usersApi } from "./users";
export { teachersApi } from "./teachers";
export { lessonsApi } from "./lessons";
export { reviewsApi } from "./reviews";
export { adminApi } from "./admin";

// Экспорт классов сервисов для создания кастомных экземпляров
export { AuthApiService } from "./auth";
export { UsersApiService } from "./users";
export { TeachersApiService } from "./teachers";
export { LessonsApiService } from "./lessons";
export { ReviewsApiService } from "./reviews";
export { AdminApiService } from "./admin";

// Объединенный API объект для удобства (совместимость с оригинальным apiService)
export const api = {
  auth: authApi,
  users: usersApi,
  teachers: teachersApi,
  lessons: lessonsApi,
  reviews: reviewsApi,
  admin: adminApi,
} as const;

// Алиас для совместимости с оригинальным кодом
export const apiService = {
  // Auth methods
  login: authApi.login.bind(authApi),
  signUp: authApi.signUp.bind(authApi),

  // User methods
  getUserProfile: usersApi.getUserProfile.bind(usersApi),
  getUserProfileById: usersApi.getUserProfileById.bind(usersApi),
  updateProfile: usersApi.updateProfile.bind(usersApi),
  getAvatar: usersApi.getAvatar.bind(usersApi),
  getIsAdmin: usersApi.getIsAdmin.bind(usersApi),

  // Teacher methods
  getTeachers: teachersApi.getTeachers.bind(teachersApi),
  getTeacherById: teachersApi.getTeacherById.bind(teachersApi),
  getTeacherProfile: teachersApi.getTeacherProfile.bind(teachersApi),
  getCategories: teachersApi.getCategories.bind(teachersApi),
  addSkill: teachersApi.addSkill.bind(teachersApi),
  getTime: teachersApi.getTime.bind(teachersApi),
  getTimeById: teachersApi.getTimeById.bind(teachersApi),
  addTime: teachersApi.addTime.bind(teachersApi),

  // Lesson methods
  getLessons: lessonsApi.getLessons.bind(lessonsApi),
  getTeacherLessons: lessonsApi.getTeacherLessons.bind(lessonsApi),
  lessonRequest: lessonsApi.lessonRequest.bind(lessonsApi),
  lessonApprove: lessonsApi.lessonApprove.bind(lessonsApi),
  lessonCancel: lessonsApi.lessonCancel.bind(lessonsApi),
  lessonStart: lessonsApi.lessonStart.bind(lessonsApi),
  lessonFinish: lessonsApi.lessonFinish.bind(lessonsApi),
  getLessonToken: lessonsApi.getLessonToken.bind(lessonsApi),
  getRoomToken: lessonsApi.getRoomToken.bind(lessonsApi),

  // Review methods
  getTeacherReviews: reviewsApi.getTeacherReviews.bind(reviewsApi),
  addReview: reviewsApi.addReview.bind(reviewsApi),

  // Admin methods
  getComplaints: adminApi.getComplaints.bind(adminApi),
  sendComplaint: adminApi.sendComplaint.bind(adminApi),
  getAdminSkills: adminApi.getAdminSkills.bind(adminApi),
  approveTeacherSkill: adminApi.approveTeacherSkill.bind(adminApi),

  // Generic request method
  request: apiClient.request.bind(apiClient),
};

// Типы для экспорта
export type ApiServices = typeof api;
