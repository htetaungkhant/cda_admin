"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { Contact } from "@/types/contact";

interface ContactUsTableProps {
  inquiries: Contact[];
  total: number;
  currentPage: number;
  limit: number;
  error?: string | null;
}

export function ContactUsTable({
  inquiries,
  total,
  currentPage,
  limit,
  error,
}: ContactUsTableProps) {
  const totalPages = Math.ceil(total / limit);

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
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Course Category</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-gray-500">
                  No inquiries found.
                </TableCell>
              </TableRow>
            ) : (
              inquiries.map((inq) => (
                <TableRow
                  key={inq.id}
                  className="h-12 hover:cursor-pointer hover:bg-gray-100"
                >
                  <TableCell>{inq.fullName}</TableCell>
                  <TableCell>{inq.email}</TableCell>
                  <TableCell>{inq.phoneNumber}</TableCell>
                  <TableCell>{inq.courseCategory}</TableCell>
                  <TableCell>{inq.message}</TableCell>
                  <TableCell>
                    {new Date(inq.createdAt).toLocaleDateString()}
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
    </>
  );
}
