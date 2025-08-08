"use client";

import React, { useEffect, useState } from "react";

import { toast } from "sonner";

import { useAsyncOperation } from "@/hooks/use-auth";
import { courseService } from "@/services/server/course-service";
import type { Course } from "@/types/course";

import { CourseFilter } from "./course-filter";
import { CourseGrid } from "./course-grid";

export function CoursesList() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const { loading, error, execute } = useAsyncOperation();

  const loadCourses = React.useCallback(async () => {
    try {
      await execute(async () => {
        const data = await courseService.getAllCourses();
        setCourses(data);
        setFilteredCourses(data);
      });
    } catch (err) {
      toast.error("Failed to load courses. Please try again.");
      console.error("Failed to fetch courses:", err);
    }
  }, [execute]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const handleCourseDeleted = () => {
    // Refresh the courses list after deletion
    loadCourses();
  };

  const handleFilterChange = (list: Course[]) => {
    setFilteredCourses(list);
  };

  if (loading && courses.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border-2 border-[#F8B624] border-t-transparent rounded-full animate-spin" />
          <span className="text-gray-600">Loading courses...</span>
        </div>
      </div>
    );
  }

  if (error && courses.length === 0) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
        {typeof error === "string"
          ? error
          : "Failed to load courses. Please try again later."}
      </div>
    );
  }

  return (
    <>
      <div className="flex w-full">
        <CourseFilter courses={courses} onFilterChange={handleFilterChange} />
      </div>
      <CourseGrid
        courses={filteredCourses}
        onCourseDeleted={handleCourseDeleted}
      />
    </>
  );
}
