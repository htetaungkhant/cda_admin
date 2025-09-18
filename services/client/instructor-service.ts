import { API_ENDPOINTS } from "@/lib/shared/constants";
import type {
  CreateInstructorFormData,
  UpdateInstructorFormData,
} from "@/lib/shared/validations";
import { apiClient } from "@/services/client/api-client";
import type { Instructor } from "@/types/instructor";

export const instructorService = {
  async getAllInstructors(): Promise<Instructor[]> {
    try {
      const response = await apiClient.get<Instructor[]>(
        API_ENDPOINTS.INSTRUCTORS
      );
      return response;
    } catch (error) {
      console.error("Failed to fetch instructors:", error);
      throw error;
    }
  },

  async getInstructorById(id: string): Promise<Instructor | null> {
    try {
      const response = await apiClient.post<Instructor | null>(
        API_ENDPOINTS.INSTRUCTOR_BY_ID,
        { id }
      );
      return response;
    } catch (error) {
      console.error("Failed to fetch instructor by id:", error);
      throw error;
    }
  },

  async createInstructor(data: CreateInstructorFormData): Promise<Instructor> {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("drivingMode", data.drivingMode);
      formData.append("description", data.description);
      formData.append("image", data.image);
      formData.append("noOfBookings", "0"); // Default as specified

      // Only append link if it's provided
      if (data.link) {
        formData.append("link", data.link);
      }

      // Only append totalDriveUrl if it's provided
      if (data.totalDriveUrl) {
        formData.append("totalDriveUrl", data.totalDriveUrl);
      }

      const response = await apiClient.uploadFormData<Instructor>(
        API_ENDPOINTS.CREATE_INSTRUCTOR,
        formData
      );
      return response;
    } catch (error) {
      console.error("Failed to create instructor:", error);
      throw error;
    }
  },

  async updateInstructor(data: UpdateInstructorFormData): Promise<Instructor> {
    try {
      const formData = new FormData();
      formData.append("id", data.id);
      formData.append("name", data.name);
      formData.append("drivingMode", data.drivingMode);
      formData.append("description", data.description);

      // Only append image if a new one is provided
      if (data.image) {
        formData.append("image", data.image);
      }

      // Only append link if it's provided
      if (data.link) {
        formData.append("link", data.link);
      }

      // Only append totalDriveUrl if it's provided
      if (data.totalDriveUrl) {
        formData.append("totalDriveUrl", data.totalDriveUrl);
      }

      const response = await apiClient.uploadFormData<Instructor>(
        API_ENDPOINTS.UPDATE_INSTRUCTOR,
        formData,
        "PUT"
      );
      return response;
    } catch (error) {
      console.error("Failed to update instructor:", error);
      throw error;
    }
  },

  async deleteInstructor(id: string): Promise<void> {
    try {
      await apiClient.delete(API_ENDPOINTS.DELETE_INSTRUCTOR, { id });
    } catch (error) {
      console.error("Failed to delete instructor:", error);
      throw error;
    }
  },
};
