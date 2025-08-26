"use client";

import React, { useState } from "react";

import { toast } from "sonner";

import { courseService } from "@/services/client/course-service";
import type { Course } from "@/types/course";

import { CourseFilter } from "./course-filter";
import { CourseGrid } from "./course-grid";

interface CoursesListProps {
  initialCourses: Course[];
}

export function CoursesList({ initialCourses }: CoursesListProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [filteredCourses, setFilteredCourses] =
    useState<Course[]>(initialCourses);

  const handleCourseDeleted = async (deletedId?: string) => {
    try {
      if (deletedId) {
        // Optimistically update lists
        setCourses((prev) =>
          prev
            .filter((c) => c.id !== deletedId)
            .sort((a, b) => {
              return (
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
              );
            })
        );
        setFilteredCourses((prev) =>
          prev
            .filter((c) => c.id !== deletedId)
            .sort((a, b) => {
              return (
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
              );
            })
        );
      } else {
        // Fallback: refetch if id not provided
        const data = await courseService.getAllCourses();
        setCourses(
          data.sort((a, b) => {
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          })
        );
        setFilteredCourses(
          data.sort((a, b) => {
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          })
        );
      }
    } catch (err) {
      toast.error("Failed to refresh courses after delete.");
      console.error("Failed to refresh courses:", err);
    }
  };

  const handleFilterChange = (list: Course[]) => {
    setFilteredCourses(list);
  };

  return (
    <>
      <div className="flex w-full">
        <CourseFilter courses={courses} onFilterChange={handleFilterChange} />
      </div>
      <CourseGrid
        courses={filteredCourses}
        onCourseDeleted={() => handleCourseDeleted()}
      />
    </>
  );
}
