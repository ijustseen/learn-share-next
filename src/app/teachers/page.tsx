import { Suspense } from "react";
import TeachersList from "@/components/teachers/TeachersList";
import "@/styles/components/teachers.scss";

export default function TeachersPage() {
  return (
    <div className="teachers-page">
      <div className="teachers-page__header">
        <h1>Наши преподаватели</h1>
        <p>
          Найдите идеального преподавателя для изучения нового навыка. Все наши
          преподаватели проверены и имеют опыт обучения.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Загрузка преподавателей...</p>
          </div>
        }
      >
        <TeachersList />
      </Suspense>
    </div>
  );
}
