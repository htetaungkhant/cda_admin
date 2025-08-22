"use client";
import React, { useMemo, useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { FaCircleInfo } from "react-icons/fa6";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { Booking } from "@/types/booking";
import type { Course } from "@/types/course";

interface BookingTableProps {
  bookings: { booking: Booking; course: Course }[];
  total: number;
  currentPage: number;
  limit: number;
  error?: string | null;
}

export function BookingTable({
  bookings,
  total,
  currentPage,
  limit,
  error,
}: BookingTableProps) {
  const totalPages = Math.ceil(total / limit);

  // Local-only course category filter
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "standard" | "bulk booking" | "intensive"
  >("all");

  // Modal state
  const [selectedBooking, setSelectedBooking] = useState<{
    booking: Booking;
    course: Course;
  } | null>(null);

  // Compute filtered bookings at top-level (hooks must be top-level)
  const filteredBookings = useMemo(() => {
    if (selectedCategory === "all") return bookings;
    return bookings.filter(
      (b) =>
        String(b.course?.category || "").toLowerCase() ===
        selectedCategory.toLowerCase()
    );
  }, [bookings, selectedCategory]);

  const coursePrice = useMemo(() => {
    if (!selectedBooking) return;

    switch (selectedBooking?.course?.category) {
      case "intensive":
        if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.primaryPrice
        ) {
          return `${selectedBooking?.course?.primaryPrice} / Includes practical test`;
        } else if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.secondaryPrice
        ) {
          return `${selectedBooking?.course?.secondaryPrice} / Without practical test`;
        }
        return selectedBooking?.booking?.price;
      case "bulk booking":
        if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.primaryPrice
        ) {
          return `${selectedBooking?.course?.primaryPrice} / Your Price`;
        } else if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.secondaryPrice
        ) {
          return `${selectedBooking?.course?.secondaryPrice} / You Save`;
        }
        return selectedBooking?.booking?.price;
      case "standard":
        if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.primaryPrice
        ) {
          return `${selectedBooking?.course?.primaryPrice} / Weekdays`;
        } else if (
          selectedBooking?.booking?.price ===
          selectedBooking?.course?.secondaryPrice
        ) {
          return `${selectedBooking?.course?.secondaryPrice} / Weekends & Evenings`;
        }
        return selectedBooking?.booking?.price;
      default:
        return selectedBooking?.booking?.price;
    }
  }, [selectedBooking]);

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white border rounded-md shadow-md">
        <Table>
          <TableHeader className="h-15">
            <TableRow>
              <TableHead className="text-blue-600 font-semibold">No.</TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Full Name
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Email
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Phone
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                <div className="flex items-center gap-2">
                  <span>Course Category</span>
                  {/* Local-only filter dropdown */}
                  <Select
                    value={selectedCategory}
                    onValueChange={(v: string) =>
                      setSelectedCategory(
                        v as "all" | "standard" | "bulk booking" | "intensive"
                      )
                    }
                  >
                    <SelectTrigger
                      size="sm"
                      className="ml-0 p-0 border-none shadow-none outline-none focus-visible:ring-0"
                    />
                    <SelectContent align="end">
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="bulk booking">Bulk booking</SelectItem>
                      <SelectItem value="intensive">Intensive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Date
              </TableHead>
              <TableHead className="text-blue-600 font-semibold text-center">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/*
             * Apply local-only filter for course category.
             * API doesn't support this filter so this is client-side only.
             */}
            {filteredBookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-gray-500">
                  No bookings found.
                </TableCell>
              </TableRow>
            ) : (
              filteredBookings.map((booking, index) => (
                <TableRow
                  key={booking.booking?.id}
                  className="h-12 hover:bg-gray-100"
                >
                  <TableCell>
                    {currentPage * limit - limit + index + 1}
                  </TableCell>
                  <TableCell>{booking.booking?.fullName}</TableCell>
                  <TableCell>{booking.booking?.email}</TableCell>
                  <TableCell>{booking.booking?.phone}</TableCell>
                  <TableCell className="capitalize">
                    {booking.course?.category}
                  </TableCell>
                  <TableCell>
                    {new Date(booking.booking?.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="flex justify-center items-center">
                    <button
                      className="text-blue-600 hover:text-blue-800 hover:cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent row click
                        setSelectedBooking(booking);
                      }}
                      aria-label="View details"
                    >
                      <FaCircleInfo size={18} />
                    </button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-6">
          <PaginationContent>
            <PaginationItem>
              {currentPage <= 1 ? (
                <span
                  className="flex items-center px-2.5 py-2 text-gray-400 text-sm font-medium cursor-not-allowed"
                  aria-disabled="true"
                >
                  <ChevronLeft size={18} />
                  Previous
                </span>
              ) : (
                <PaginationPrevious
                  href={`?page=${currentPage - 1}&limit=${limit}`}
                />
              )}
            </PaginationItem>
            {/* Compact pagination: show first, last, current, neighbors, ellipsis */}
            {totalPages <= 7 ? (
              Array.from({ length: totalPages }).map((_, idx) => (
                <PaginationItem key={idx}>
                  <PaginationLink
                    href={`?page=${idx + 1}&limit=${limit}`}
                    isActive={currentPage === idx + 1}
                  >
                    {idx + 1}
                  </PaginationLink>
                </PaginationItem>
              ))
            ) : (
              <>
                {/* First page */}
                <PaginationItem>
                  <PaginationLink
                    href={`?page=1&limit=${limit}`}
                    isActive={currentPage === 1}
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                {/* Ellipsis before current if needed */}
                {currentPage > 4 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                {/* Pages around current */}
                {Array.from({ length: 3 }).map((_, idx) => {
                  const pageNum = currentPage - 1 + idx;
                  if (pageNum <= 1 || pageNum >= totalPages) return null;
                  return (
                    <PaginationItem key={pageNum}>
                      <PaginationLink
                        href={`?page=${pageNum}&limit=${limit}`}
                        isActive={currentPage === pageNum}
                      >
                        {pageNum}
                      </PaginationLink>
                    </PaginationItem>
                  );
                })}
                {/* Ellipsis after current if needed */}
                {currentPage < totalPages - 3 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                {/* Last page */}
                <PaginationItem>
                  <PaginationLink
                    href={`?page=${totalPages}&limit=${limit}`}
                    isActive={currentPage === totalPages}
                  >
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}
            <PaginationItem>
              {currentPage >= totalPages ? (
                <span
                  className="flex items-center px-2.5 py-2 text-gray-400 text-sm font-medium cursor-not-allowed"
                  aria-disabled="true"
                >
                  Next
                  <ChevronRight size={18} />
                </span>
              ) : (
                <PaginationNext
                  href={`?page=${currentPage + 1}&limit=${limit}`}
                />
              )}
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Details Modal */}
      <Dialog
        open={!!selectedBooking}
        onOpenChange={() => setSelectedBooking(null)}
        modal
      >
        <DialogContent className="sm:max-w-[80vw]">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogClose />
          </DialogHeader>
          {selectedBooking && (
            <div className="rounded-lg bg-gray-50 p-6 shadow-sm overflow-y-auto max-h-[80vh]">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-yellow-600">
                    {selectedBooking.booking?.fullName.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {selectedBooking.booking?.fullName}
                  </div>
                  <div className="text-sm text-gray-500">
                    {selectedBooking.booking?.email}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Phone
                  </span>
                  <span className="block text-base text-gray-800">
                    {selectedBooking.booking?.phone}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Date
                  </span>
                  <span className="block text-base text-gray-800">
                    {new Date(
                      selectedBooking.booking?.createdAt
                    ).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Course Category
                  </span>
                  <span className="block text-base text-gray-800 capitalize">
                    {selectedBooking?.course?.category}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Course Name
                  </span>
                  <span className="block text-base text-gray-800 capitalize">
                    {selectedBooking?.course?.name || "N/A"}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Course Price
                  </span>
                  <span className="block text-base text-gray-800">
                    {coursePrice || "N/A"}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Driving Mode
                  </span>
                  <span className="block text-base text-gray-800 capitalize">
                    {selectedBooking?.course?.drivingMode || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
