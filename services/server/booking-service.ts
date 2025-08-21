import { cookies, headers } from "next/headers";

import { API_ENDPOINTS } from "@/lib/shared/constants";
import type { Booking } from "@/types/booking";
import { Course } from "@/types/course";

export const bookingService = {
  async getAllBookings(
    page = 1,
    limit = 10,
    sort = "desc"
  ): Promise<{
    list: { booking: Booking; course: Course }[];
    total: number;
    page: number;
    limit: number;
  }> {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("access_token")?.value;

      // Build absolute URL for server-side fetch
      const hdrs = await headers();
      const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
      const proto = hdrs.get("x-forwarded-proto") ?? "http";
      if (!host) throw new Error("Missing host header");
      const origin = `${proto}://${host}`;
      // Use correct endpoint for bookings and add pagination params
      const url = `${origin}${process.env.NEXT_PUBLIC_API_URL}${API_ENDPOINTS.GET_ALL_BOOKINGS}`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ page, limit, sort }),
        cache: "no-store",
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Request failed with status ${res.status}`);
      }

      return (await res.json()) as {
        list: { booking: Booking; course: Course }[];
        total: number;
        page: number;
        limit: number;
      };
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
      throw error;
    }
  },

  async getBookingById(
    id: string
  ): Promise<{ booking: Booking; course: Course } | null> {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("access_token")?.value;

      const hdrs = await headers();
      const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
      const proto = hdrs.get("x-forwarded-proto") ?? "http";
      if (!host) throw new Error("Missing host header");
      const origin = `${proto}://${host}`;
      const bookingPath = API_ENDPOINTS.BOOKING_BY_ID.replace(":id", id);
      const url = `${origin}${process.env.NEXT_PUBLIC_API_URL}${bookingPath}`;

      const res = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        cache: "no-store",
      });

      if (res.status === 404) return null;

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Request failed with status ${res.status}`);
      }

      return (await res.json()) as { booking: Booking; course: Course };
    } catch (error) {
      console.error("Failed to get contact by id:", error);
      throw error;
    }
  },
};
