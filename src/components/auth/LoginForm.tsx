"use client";

import { useState } from "react";
import { apiService } from "@/lib/api";

interface LoginFormProps {
  onSuccess: () => void;
  onSwitchToRegister: () => void;
}

export default function LoginForm({
  onSuccess,
  onSwitchToRegister,
}: LoginFormProps) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await apiService.login(formData);

      // Сохраняем токен в localStorage
      localStorage.setItem("userToken", response.token);

      onSuccess();
    } catch (err: any) {
      console.error("Ошибка входа:", err);

      if (err.response?.status === 401) {
        setError("Неверный email или пароль");
      } else if (err.response?.status === 404) {
        setError("Пользователь не найден");
      } else {
        setError(err.response?.data?.message || "Ошибка входа в систему");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form">
      <h2 className="auth-form__title">Вход в систему</h2>

      {error && <div className="auth-form__error">{error}</div>}

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="form-input"
          placeholder="Введите ваш email"
        />
      </div>

      <div className="form-group">
        <label htmlFor="password" className="form-label">
          Пароль
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={formData.password}
          onChange={handleChange}
          className="form-input"
          placeholder="Введите пароль"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn--primary btn--full"
      >
        {loading ? "Вход..." : "Войти"}
      </button>

      <div className="auth-form__footer">
        <p>
          Нет аккаунта?{" "}
          <button
            type="button"
            onClick={onSwitchToRegister}
            className="auth-link"
          >
            Зарегистрироваться
          </button>
        </p>
      </div>
    </form>
  );
}
