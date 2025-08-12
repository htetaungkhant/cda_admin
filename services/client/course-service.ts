import { API_ENDPOINTS } from "@/lib/shared/constants";
import type { CreateCourseFormData } from "@/lib/shared/validations";
import { apiClient } from "@/services/client/api-client";
import type { Course } from "@/types/course";

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    return apiClient.get<Course[]>(API_ENDPOINTS.GET_ALL_COURSES);
  },

  async getCourseById(id: string): Promise<Course | null> {
    const all = await this.getAllCourses();
    return all.find((c) => c.id === id) ?? null;
  },

  async createCourse(data: CreateCourseFormData): Promise<Course> {
    return apiClient.post<Course>(API_ENDPOINTS.CREATE_COURSE, data);
  },

  async updateCourse(data: { id: string } & Partial<CreateCourseFormData>): Promise<Course> {
    return apiClient.put<Course>(API_ENDPOINTS.UPDATE_COURSE, data);
  },

  async deleteCourse(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.DELETE_COURSE, { id });
  },
};
