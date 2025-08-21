"use client";
import React, { useState } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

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

  // Modal state
  const [selectedInquiry, setSelectedInquiry] = useState<Contact | null>(null);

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
                Course Category
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Message
              </TableHead>
              <TableHead className="text-blue-600 font-semibold">
                Date
              </TableHead>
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
              inquiries.map((inq, index) => (
                <TableRow
                  key={inq.id}
                  className="h-12 hover:cursor-pointer hover:bg-gray-100"
                  onClick={() => setSelectedInquiry(inq)}
                >
                  <TableCell>
                    {currentPage * limit - limit + index + 1}
                  </TableCell>
                  <TableCell>{inq.fullName}</TableCell>
                  <TableCell>{inq.email}</TableCell>
                  <TableCell>{inq.phoneNumber}</TableCell>
                  <TableCell className="capitalize">
                    {inq.courseCategory}
                  </TableCell>
                  <TableCell className="max-w-44 xl:max-w-52 overflow-hidden whitespace-nowrap text-ellipsis">
                    {inq.message}
                  </TableCell>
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

      {/* Details Modal */}
      <Dialog
        open={!!selectedInquiry}
        onOpenChange={() => setSelectedInquiry(null)}
        modal
      >
        <DialogContent className="sm:max-w-[80vw]">
          <DialogHeader>
            <DialogTitle>Inquiry Details</DialogTitle>
            <DialogClose />
          </DialogHeader>
          {selectedInquiry && (
            <div className="rounded-lg bg-gray-50 p-6 shadow-sm overflow-y-auto max-h-[80vh]">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-yellow-600">
                    {selectedInquiry.fullName.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {selectedInquiry.fullName}
                  </div>
                  <div className="text-sm text-gray-500">
                    {selectedInquiry.email}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Phone
                  </span>
                  <span className="block text-base text-gray-800">
                    {selectedInquiry.phoneNumber}
                  </span>
                </div>
                <div>
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Course Category
                  </span>
                  <span className="block text-base text-gray-800 capitalize">
                    {selectedInquiry.courseCategory}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Message
                  </span>
                  <span className="block text-base text-gray-800 whitespace-pre-line">
                    {selectedInquiry.message}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium text-gray-500 mb-1">
                    Date
                  </span>
                  <span className="block text-base text-gray-800">
                    {new Date(selectedInquiry.createdAt).toLocaleString()}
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
