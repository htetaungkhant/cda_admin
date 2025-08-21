import { API_ENDPOINTS } from "@/lib/shared/constants";
import { apiClient } from "@/services/client/api-client";
import type { Booking } from "@/types/booking";
import type { Course } from "@/types/course";

export const bookingService = {
  async getAllBookings(): Promise<{
    list: { booking: Booking; course: Course }[];
    total: number;
    page: number;
    limit: number;
  }> {
    return apiClient.get<{
      list: { booking: Booking; course: Course }[];
      total: number;
      page: number;
      limit: number;
    }>(API_ENDPOINTS.GET_ALL_BOOKINGS);
  },

  async getBookingById(
    id: string
  ): Promise<{ booking: Booking; course: Course } | null> {
    const path = API_ENDPOINTS.BOOKING_BY_ID.replace(":id", id);
    return apiClient.get<{ booking: Booking; course: Course } | null>(path);
  },

  async deleteBooking(id: string): Promise<void> {
    const path = API_ENDPOINTS.DELETE_BOOKING.replace(":id", id);
    await apiClient.delete(path);
  },
};
