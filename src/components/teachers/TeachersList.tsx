"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { apiService } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import TeacherCard from "./TeacherCard";
import TeachersFilter from "./TeachersFilter";

interface TeacherProfile {
  avatar: string;
  user_id: number;
  teacher_id: number;
  registration_date: Date;
  email: string;
  name: string;
  surname: string;
  birthdate: string;
  finished_lessons: number;
  count_of_students: number;
  common_reviews_count: number;
  common_rate: number;
  skills: TeacherSkill[];
  earnings?: number;
}

interface TeacherSkill {
  about: string;
  category_id: number;
  category_name: string;
  rate: number;
  skill_id: number;
  video_card_link: string;
}

export default function TeachersList() {
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [filteredTeachers, setFilteredTeachers] = useState<TeacherProfile[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const loadTeachers = async () => {
    try {
      setLoading(true);
      setError(null);
      const teachersData = await apiService.getTeachers();
      setTeachers(teachersData);
      setFilteredTeachers(teachersData);
    } catch (err) {
      console.error("Ошибка загрузки преподавателей:", err);
      setError("Не удалось загрузить список преподавателей");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) {
      if (!isAuthenticated) {
        router.push("/auth");
        return;
      }
      loadTeachers();
    }
  }, [authLoading, isAuthenticated, router]);

  const handleFilterChange = useCallback(
    (filters: { category: string; search: string }) => {
      let filtered = [...teachers];

      // Фильтр по категории
      if (filters.category) {
        filtered = filtered.filter((teacher) =>
          teacher.skills.some(
            (skill) => skill.category_id.toString() === filters.category
          )
        );
      }

      // Фильтр по поиску
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter((teacher) => {
          const fullName = `${teacher.name} ${teacher.surname}`.toLowerCase();
          const skillNames = teacher.skills
            .map((skill) => skill.category_name.toLowerCase())
            .join(" ");

          return (
            fullName.includes(searchLower) || skillNames.includes(searchLower)
          );
        });
      }

      setFilteredTeachers(filtered);
    },
    [teachers]
  );

  if (authLoading || loading) {
    return (
      <div className="teachers-list">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Загрузка преподавателей...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="teachers-list">
        <div className="error-container">
          <p className="error-message">{error}</p>
          <button onClick={loadTeachers} className="btn btn--primary">
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="teachers-list">
      <TeachersFilter onFilterChange={handleFilterChange} />

      <div className="teachers-results">
        <div className="results-header">
          <h2>Найдено преподавателей: {filteredTeachers.length}</h2>
        </div>

        {filteredTeachers.length === 0 ? (
          <div className="no-results">
            <p>Преподаватели не найдены</p>
            <p>Попробуйте изменить параметры поиска</p>
          </div>
        ) : (
          <div className="teachers-grid">
            {filteredTeachers.map((teacher) => (
              <TeacherCard key={teacher.teacher_id} teacher={teacher} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
