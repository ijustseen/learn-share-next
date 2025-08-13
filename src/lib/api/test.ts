/**
 * Простой тест API для проверки совместимости
 */

import { apiService } from "./index";

// Пример использования API (точно как в оригинальном коде)
export async function testApiCompatibility() {
  try {
    // Тест аутентификации
    const loginResult = await apiService.login({
      email: "test@example.com",
      password: "password123",
    });
    console.log("Login result:", loginResult);

    // Тест получения категорий
    const categories = await apiService.getCategories();
    console.log("Categories:", categories);

    // Тест получения преподавателей
    const teachers = await apiService.getTeachers({
      category: "1",
    });
    console.log("Teachers:", teachers);

    // Тест получения профиля пользователя
    const profile = await apiService.getUserProfile();
    console.log("User profile:", profile);

    console.log("✅ API совместимость проверена успешно!");
  } catch (error) {
    console.error("❌ Ошибка API:", error);
  }
}

// Экспорт для использования в компонентах
export { apiService as api };
