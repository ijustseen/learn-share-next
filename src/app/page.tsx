import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1 style={{ marginBottom: "2rem" }}>
        LearnShare - Платформа для обучения
      </h1>
      <p style={{ marginBottom: "2rem", color: "#666" }}>
        Найдите идеального преподавателя или станьте преподавателем сами
      </p>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
        <Link href="/teachers" className="btn btn--primary">
          Найти преподавателя
        </Link>
        <Link href="/auth" className="btn btn--outline">
          Войти
        </Link>
      </div>
    </div>
  );
}
