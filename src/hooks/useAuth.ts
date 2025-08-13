"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: number;
  email: string;
  name: string;
  surname: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    try {
      const token = localStorage.getItem("userToken");

      if (token) {
        // В реальном приложении здесь бы была проверка токена на сервере
        // Пока что просто считаем, что если токен есть, то пользователь авторизован
        setIsAuthenticated(true);
        // Можно добавить загрузку данных пользователя
      } else {
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Ошибка проверки авторизации:", error);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = (token: string) => {
    localStorage.setItem("userToken", token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("userToken");
    setUser(null);
    setIsAuthenticated(false);
    router.push("/auth");
  };

  const requireAuth = () => {
    if (!loading && !isAuthenticated) {
      router.push("/auth");
      return false;
    }
    return true;
  };

  return {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    requireAuth,
    checkAuth,
  };
}
