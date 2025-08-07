import { API_ENDPOINTS } from "@/lib/shared/constants";
import type { CreateCourseFormData } from "@/lib/shared/validations";
import { apiClient } from "@/services/client/api-client";
import type { Course } from "@/types/course";

export const courseService = {
  async getAllCourses(): Promise<Course[]> {
    try {
      const response = await apiClient.get<Course[]>(
        API_ENDPOINTS.GET_ALL_COURSES
      );
      return response;
    } catch (error) {
      console.error("Failed to fetch courses:", error);
      throw error;
    }
  },

  async createCourse(data: CreateCourseFormData): Promise<Course> {
    try {
      const response = await apiClient.post<Course>(
        API_ENDPOINTS.CREATE_COURSE,
        data
      );
      return response;
    } catch (error) {
      console.error("Failed to create course:", error);
      throw error;
    }
  },

  async deleteCourse(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.DELETE_COURSE, { id });
    } catch (error) {
      console.error("Failed to delete course:", error);
      throw error;
    }
  },
};
