import { API_ENDPOINTS } from '@/lib/shared/constants';
import type { CreateInstructorFormData } from '@/lib/shared/validations';
import { apiClient } from '@/services/client/api-client';
import type { Instructor } from '@/types/instructor';

export const instructorService = {
  async getAllInstructors(): Promise<Instructor[]> {
    try {
      const response = await apiClient.get<Instructor[]>(API_ENDPOINTS.INSTRUCTORS);
      return response;
    } catch (error) {
      console.error('Failed to fetch instructors:', error);
      throw error;
    }
  },

  async createInstructor(data: CreateInstructorFormData): Promise<Instructor> {
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('drivingMode', data.drivingMode);
      formData.append('description', data.description);
      formData.append('link', data.link);
      formData.append('image', data.image);
      formData.append('noOfBookings', '0'); // Default as specified

      const response = await apiClient.uploadFormData<Instructor>(
        API_ENDPOINTS.CREATE_INSTRUCTOR,
        formData
      );
      return response;
    } catch (error) {
      console.error('Failed to create instructor:', error);
      throw error;
    }
  },
};
