"use client";

import Image from "next/image";
import Link from "next/link";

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

interface TeacherCardProps {
  teacher: TeacherProfile;
}

export default function TeacherCard({ teacher }: TeacherCardProps) {
  const getAvatarUrl = (avatar: string) => {
    if (!avatar) return "/default-avatar.svg";
    if (avatar.startsWith("http")) return avatar;
    return `${process.env.NEXT_PUBLIC_API_URL}/api/image?filename=${avatar}`;
  };

  return (
    <div className="teacher-card">
      <div className="teacher-card__header">
        <div className="teacher-card__avatar">
          <Image
            src={getAvatarUrl(teacher.avatar)}
            alt={`${teacher.name} ${teacher.surname}`}
            width={80}
            height={80}
            className="avatar"
          />
        </div>
        <div className="teacher-card__info">
          <h3 className="teacher-card__name">
            {teacher.name} {teacher.surname}
          </h3>
          <div className="teacher-card__rating">
            <span className="rating-stars">
              {"★".repeat(Math.floor(teacher.common_rate))}
              {"☆".repeat(5 - Math.floor(teacher.common_rate))}
            </span>
            <span className="rating-value">
              {teacher.common_rate.toFixed(1)} ({teacher.common_reviews_count}{" "}
              отзывов)
            </span>
          </div>
        </div>
      </div>

      <div className="teacher-card__stats">
        <div className="stat">
          <span className="stat__value">{teacher.finished_lessons}</span>
          <span className="stat__label">уроков проведено</span>
        </div>
        <div className="stat">
          <span className="stat__value">{teacher.count_of_students}</span>
          <span className="stat__label">студентов</span>
        </div>
      </div>

      <div className="teacher-card__skills">
        {teacher.skills.slice(0, 3).map((skill) => (
          <span key={skill.skill_id} className="skill-tag">
            {skill.category_name}
          </span>
        ))}
        {teacher.skills.length > 3 && (
          <span className="skill-tag skill-tag--more">
            +{teacher.skills.length - 3} еще
          </span>
        )}
      </div>

      <div className="teacher-card__actions">
        <Link
          href={`/teachers/${teacher.teacher_id}`}
          className="btn btn--primary"
        >
          Подробнее
        </Link>
        <button className="btn btn--secondary">Написать</button>
      </div>
    </div>
  );
}
