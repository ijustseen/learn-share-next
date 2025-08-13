/**
 * API сервис для административной панели - совместимость с оригинальным бекендом
 */

import { apiClient } from "./client";

// Используем оригинальные типы для совместимости
interface ComplaintData {
  description: string;
  reason: string;
  reported_id: number;
}

interface Complaint {
  complainer_avatar: string;
  complainer_email: string;
  complainer_id: number;
  complainer_name: string;
  complainer_surname: string;
  complaint_id: number;
  date: string;
  description: string;
  reason: string;
  reported_avatar: string;
  reported_email: string;
  reported_id: number;
  reported_name: string;
  reported_surname: string;
  status?: "pending" | "resolved" | "rejected";
}

interface ComplaintResponse {
  complaints: Complaint[];
}

interface AdminTeacher {
  avatar: string;
  name: string;
  surname: string;
  teacher_id: number;
}

interface AdminTeacherSkill {
  about: string;
  category_id: number;
  rate: number;
  skill_id: number;
  teacher_id: number;
  video_card_link: string;
  is_active: boolean;
  reviews_count: number;
}

interface GetAdminSkills {
  skills: AdminTeacherSkill[];
  teachers: AdminTeacher[];
}

export class AdminApiService {
  /** Получение списка жалоб */
  async getComplaints(): Promise<Complaint[]> {
    const response = await apiClient.get<ComplaintResponse>(
      "/api/admin/complaints"
    );
    return response.complaints;
  }

  /** Создание жалобы */
  async sendComplaint(data: ComplaintData): Promise<string> {
    return await apiClient.postStatus("/api/complaint", data);
  }

  /** Получение навыков преподавателей для админ панели */
  async getAdminSkills(): Promise<GetAdminSkills> {
    return await apiClient.get<GetAdminSkills>("/api/admin/skills");
  }

  /** Одобрение навыка преподавателя */
  async approveTeacherSkill(id: number): Promise<string> {
    return await apiClient.putStatus(`/api/admin/skills/${id}/approve`);
  }
}

export const adminApi = new AdminApiService();
