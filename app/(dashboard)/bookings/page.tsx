import { bookingService } from "@/services/server/booking-service";
import type { Booking } from "@/types/booking";
import type { Course } from "@/types/course";

import { BookingTable } from "./(components)/BookingTable";

// Server Component with SSR data fetching
interface BookingsPageProps {
  searchParams?: Promise<{
    page?: string;
    limit?: string;
    sort?: string;
  }>;
}

const DEFAULT_LIMIT = 10;
const DEFAULT_SORT = "desc";

export default async function BookingsPage({
  searchParams,
}: BookingsPageProps) {
  const searchParamsObj = await searchParams;
  const currentPage = Number(searchParamsObj?.page) || 1;
  const limit = Number(searchParamsObj?.limit) || DEFAULT_LIMIT;
  const sort = searchParamsObj?.sort || DEFAULT_SORT;

  let bookings: { booking: Booking; course: Course }[] = [];
  let total = 0;
  let error: string | null = null;

  try {
    const result = await bookingService.getAllBookings(
      currentPage,
      limit,
      sort
    );
    bookings = result.list;
    total = result.total;
  } catch {
    error = "Failed to load bookings. Please try again later.";
    bookings = [];
    total = 0;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
        <p className="text-gray-600 mt-2">
          Manage lesson bookings and scheduling
        </p>
      </div>

      <BookingTable
        bookings={bookings}
        total={total}
        currentPage={currentPage}
        limit={limit}
        error={error}
      />
    </div>
  );
}
