import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div style={{ padding: "2rem" }}>
        <h1>Мой кабинет</h1>
        <p>Добро пожаловать в ваш личный кабинет!</p>
        <div style={{ marginTop: "2rem" }}>
          <h2>Быстрые действия:</h2>
          <ul style={{ marginTop: "1rem" }}>
            <li>Просмотр уроков</li>
            <li>Управление профилем</li>
            <li>История платежей</li>
          </ul>
        </div>
      </div>
    </ProtectedRoute>
  );
}
