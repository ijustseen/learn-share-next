/**
 * HTTP клиент для API запросов - совместимость с оригинальным бекендом
 */

import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";

/** Конфигурация API клиента */
interface ApiClientConfig {
  /** Базовый URL API */
  baseURL: string;
  /** Таймаут запросов в миллисекундах */
  timeout?: number;
  /** Дополнительные заголовки */
  headers?: Record<string, string>;
}

/** Класс для работы с API */
export class ApiClient {
  private instance: AxiosInstance;

  constructor(config: ApiClientConfig) {
    this.instance = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
    });

    this.setupInterceptors();
  }

  /** Настройка перехватчиков запросов и ответов */
  private setupInterceptors(): void {
    // Перехватчик запросов - добавляем токен авторизации
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Добавляем токен только на клиенте (совместимость с оригинальным API)
        if (typeof window !== "undefined") {
          const token = localStorage.getItem("userToken"); // Используем оригинальное имя токена
          if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }
        return config;
      },
      (error: unknown) => Promise.reject(error)
    );

    // Перехватчик ответов - обработка ошибок
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error: unknown) => {
        const axiosError = error as { response?: { status?: number } };
        if (axiosError.response?.status === 401) {
          // Токен истек или недействителен
          if (typeof window !== "undefined") {
            localStorage.removeItem("userToken");
            window.location.href = "/auth";
          }
        }
        return Promise.reject(error);
      }
    );
  }

  /** Выполнение GET запроса - возвращает прямой ответ как в оригинальном API */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.get<T>(url, config);
    return response.data;
  }

  /** Выполнение POST запроса - возвращает прямой ответ */
  async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.post<T>(url, data, config);
    return response.data;
  }

  /** Выполнение PUT запроса - возвращает прямой ответ */
  async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.put<T>(url, data, config);
    return response.data;
  }

  /** Выполнение PATCH запроса - возвращает прямой ответ */
  async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const response = await this.instance.patch<T>(url, data, config);
    return response.data;
  }

  /** Выполнение DELETE запроса - возвращает прямой ответ */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.delete<T>(url, config);
    return response.data;
  }

  /** Скачивание файла */
  async downloadFile(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<ArrayBuffer> {
    const response = await this.instance.get<ArrayBuffer>(url, {
      ...config,
      responseType: "arraybuffer",
    });
    return response.data;
  }

  /** Универсальный метод для выполнения запросов */
  async request<T>(config: AxiosRequestConfig): Promise<T> {
    const response = await this.instance.request<T>(config);
    return response.data;
  }

  /** Получение статуса ответа (для совместимости) */
  async getStatus(url: string, config?: AxiosRequestConfig): Promise<string> {
    const response = await this.instance.get(url, config);
    return response.statusText;
  }

  /** POST запрос с возвратом статуса */
  async postStatus(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<string> {
    const response = await this.instance.post(url, data, config);
    return response.statusText;
  }

  /** PUT запрос с возвратом статуса */
  async putStatus(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<string> {
    const response = await this.instance.put(url, data, config);
    return response.statusText;
  }
}

/** Создание экземпляра API клиента */
export const createApiClient = (config: ApiClientConfig): ApiClient => {
  return new ApiClient(config);
};

/** Основной API клиент */
export const apiClient = createApiClient({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080",
  timeout: 15000,
});
