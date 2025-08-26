import React from "react";

import { courseService } from "@/services/server/course-service";
import type { Course } from "@/types/course";

import { CoursesList } from "./(components)/courses-list";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  let courses: Course[] = [];
  let error: string | null = null;

  try {
    courses = await courseService.getAllCourses();
    // sort by date
    courses.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  } catch (err) {
    console.error("Failed to fetch courses:", err);
    error = "Failed to load courses. Please try again later.";
    courses = [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
        <p className="text-gray-600 mt-2">
          Manage driving courses and lesson packages
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Course List Component */}
      <CoursesList initialCourses={courses} />
    </div>
  );
}
