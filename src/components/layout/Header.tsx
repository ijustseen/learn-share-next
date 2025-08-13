"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { isAuthenticated, logout, loading } = useAuth();

  if (loading) {
    return null; // Или показать скелетон
  }

  return (
    <header className="header">
      <div className="header__container">
        <Link href="/" className="header__logo">
          LearnShare
        </Link>

        <nav className="header__nav">
          {isAuthenticated ? (
            <>
              <Link href="/teachers" className="header__link">
                Преподаватели
              </Link>
              <Link href="/dashboard" className="header__link">
                Мой кабинет
              </Link>
              <button onClick={logout} className="btn btn--outline btn--sm">
                Выйти
              </button>
            </>
          ) : (
            <Link href="/auth" className="btn btn--primary btn--sm">
              Войти
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
