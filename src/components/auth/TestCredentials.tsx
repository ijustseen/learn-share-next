"use client";

interface TestCredentialsProps {
  onFillLogin: (email: string, password: string) => void;
  onFillRegister: (data: {
    name: string;
    surname: string;
    email: string;
    password: string;
    birthdate: string;
  }) => void;
}

export default function TestCredentials({
  onFillLogin,
  onFillRegister,
}: TestCredentialsProps) {
  const testUsers = [
    {
      name: "Иван",
      surname: "Петров",
      email: "ivan.petrov@example.com",
      password: "password123",
      birthdate: "1990-05-15",
    },
    {
      name: "Мария",
      surname: "Сидорова",
      email: "maria.sidorova@example.com",
      password: "password123",
      birthdate: "1985-08-22",
    },
    {
      name: "Алексей",
      surname: "Козлов",
      email: "alexey.kozlov@example.com",
      password: "password123",
      birthdate: "1992-12-03",
    },
  ];

  return (
    <div className="test-credentials">
      <h3>Тестовые данные</h3>
      <p>Для быстрого тестирования:</p>

      <div className="test-users">
        {testUsers.map((user, index) => (
          <div key={index} className="test-user">
            <strong>
              {user.name} {user.surname}
            </strong>
            <div className="test-actions">
              <button
                type="button"
                onClick={() => onFillLogin(user.email, user.password)}
                className="btn btn--outline btn--sm"
              >
                Заполнить вход
              </button>
              <button
                type="button"
                onClick={() => onFillRegister(user)}
                className="btn btn--outline btn--sm"
              >
                Заполнить регистрацию
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
