"use client";

import { useState } from "react";
import { apiService } from "@/lib/api";
import AvatarUpload from "./AvatarUpload";

interface RegisterFormProps {
  onSuccess: () => void;
  onSwitchToLogin: () => void;
}

export default function RegisterForm({
  onSuccess,
  onSwitchToLogin,
}: RegisterFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    confirmPassword: "",
    birthdate: "",
  });
  const [avatar, setAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Проверка совпадения паролей
    if (formData.password !== formData.confirmPassword) {
      setError("Пароли не совпадают");
      setLoading(false);
      return;
    }

    // Проверка валидности email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Введите корректный email адрес");
      setLoading(false);
      return;
    }

    // Проверка длины пароля
    if (formData.password.length < 6) {
      setError("Пароль должен содержать минимум 6 символов");
      setLoading(false);
      return;
    }

    try {
      const registerData = {
        name: formData.name,
        surname: formData.surname,
        email: formData.email,
        password: formData.password,
        birthdate: new Date(formData.birthdate).toISOString(),
        ...(avatar && { avatar }), // Добавляем avatar только если он есть
      };

      const response = await apiService.signUp(registerData);

      // Сохраняем токен в localStorage
      localStorage.setItem("userToken", response.token);

      onSuccess();
    } catch (err: unknown) {
      console.error("Ошибка регистрации:", err);

      if (err.response?.status === 409) {
        setError("Пользователь с таким email уже существует");
      } else if (err.response?.status === 400) {
        setError("Неверные данные. Проверьте правильность заполнения полей");
      } else {
        setError(err.response?.data?.message || "Ошибка регистрации");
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
      <h2 className="auth-form__title">Регистрация</h2>

      {error && <div className="auth-form__error">{error}</div>}

      <AvatarUpload onAvatarChange={setAvatar} />

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Имя
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            placeholder="Ваше имя"
          />
        </div>

        <div className="form-group">
          <label htmlFor="surname" className="form-label">
            Фамилия
          </label>
          <input
            id="surname"
            name="surname"
            type="text"
            required
            value={formData.surname}
            onChange={handleChange}
            className="form-input"
            placeholder="Ваша фамилия"
          />
        </div>
      </div>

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
        <label htmlFor="birthdate" className="form-label">
          Дата рождения
        </label>
        <input
          id="birthdate"
          name="birthdate"
          type="date"
          required
          value={formData.birthdate}
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div className="form-row">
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
            placeholder="Создайте пароль"
            minLength={6}
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword" className="form-label">
            Подтвердите пароль
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-input"
            placeholder="Повторите пароль"
            minLength={6}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn btn--primary btn--full"
      >
        {loading ? "Регистрация..." : "Зарегистрироваться"}
      </button>

      <div className="auth-form__footer">
        <p>
          Уже есть аккаунт?{" "}
          <button type="button" onClick={onSwitchToLogin} className="auth-link">
            Войти
          </button>
        </p>
      </div>
    </form>
  );
}
