import React from "react";

import { instructorService } from "@/services/server/instructor-service";
import type { Instructor } from "@/types/instructor";

import { InstructorList } from "./(components)/instructor-list";

export const dynamic = "force-dynamic";

// Server Component with SSR data fetching
export default async function InstructorsPage() {
  let instructors: Instructor[] = [];
  let error: string | null = null;

  try {
    instructors = await instructorService.getAllInstructors();
    // sort by date
    instructors.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  } catch (err) {
    console.error("Failed to fetch instructors:", err);
    error = "Failed to load instructors. Please try again later.";
    // Fallback to empty array to prevent page crash
    instructors = [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Instructors</h1>
        <p className="text-gray-600 mt-2">
          Manage driving instructors and their information
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Instructor List with Filter */}
      <InstructorList initialInstructors={instructors} />
    </div>
  );
}
