"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import TestCredentials from "./TestCredentials";

type AuthMode = "login" | "register";

export default function AuthContainer() {
  const [mode, setMode] = useState<AuthMode>("login");
  const router = useRouter();

  const handleAuthSuccess = () => {
    // Перенаправляем на страницу преподавателей после успешной авторизации
    router.push("/teachers");
  };

  const switchToRegister = () => setMode("register");
  const switchToLogin = () => setMode("login");

  return (
    <div className="auth-container">
      <div className="auth-card">
        {mode === "login" ? (
          <LoginForm
            onSuccess={handleAuthSuccess}
            onSwitchToRegister={switchToRegister}
          />
        ) : (
          <RegisterForm
            onSuccess={handleAuthSuccess}
            onSwitchToLogin={switchToLogin}
          />
        )}

        {process.env.NODE_ENV === "development" && (
          <div className="test-credentials">
            <h3>Тестовые данные для разработки</h3>
            <p>Email: test@example.com</p>
            <p>Пароль: password123</p>
            <p>Для регистрации используйте любой новый email</p>
          </div>
        )}
      </div>
    </div>
  );
}
