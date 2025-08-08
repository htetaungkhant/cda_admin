"use client";

import React, { useEffect, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { GiCarWheel } from "react-icons/gi";

import { Button } from "@/components/ui/button";
import type { Course } from "@/types/course";

type DrivingModeFilter = "all" | "manual" | "automatic";

interface CourseFilterProps {
  courses: Course[];
  onFilterChange: (filteredCourses: Course[]) => void;
}

export function CourseFilter({ courses, onFilterChange }: CourseFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<DrivingModeFilter>(
    (searchParams?.get("mode") || "all") as DrivingModeFilter
  );

  const applyFilter = (mode: DrivingModeFilter, updateUrl: boolean = true) => {
    setActiveFilter(mode);

    let filtered: Course[] = courses;
    if (mode !== "all") {
      filtered = courses.filter((c) => c.drivingMode === mode);
    }

    onFilterChange(filtered);

    if (updateUrl) {
      const params = new URLSearchParams(searchParams?.toString());
      if (mode === "all") {
        params.delete("mode");
      } else {
        params.set("mode", mode);
      }
      router.replace(`?${params.toString()}`);
    }
  };

  // Initialize from URL on mount and when search params change
  useEffect(() => {
    const value = (searchParams?.get("mode") || "all") as DrivingModeFilter;
    const normalized: DrivingModeFilter =
      value === "manual" || value === "automatic" ? value : "all";
    applyFilter(normalized, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Re-apply current filter whenever the courses list changes
  useEffect(() => {
    applyFilter(activeFilter, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses]);

  return (
    <div className="flex items-center gap-3 py-1">
      <span className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1">
        <GiCarWheel className="text-primary w-4 h-4" aria-hidden="true" />
        <span className="font-medium">Driving mode:</span>
      </span>
      <div
        role="group"
        aria-label="Filter courses by driving mode"
        className="flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1"
      >
        <Button
          size="sm"
          variant={activeFilter === "all" ? "default" : "outline"}
          className={`h-8 rounded-full px-3 text-xs sm:text-sm cursor-pointer ${
            activeFilter === "all"
              ? "bg-primary text-white border-primary"
              : "border-gray-300 text-gray-700 hover:bg-primary/10"
          }`}
          onClick={() => applyFilter("all")}
        >
          All
        </Button>
        <Button
          size="sm"
          variant={activeFilter === "manual" ? "default" : "outline"}
          className={`h-8 rounded-full px-3 text-xs sm:text-sm cursor-pointer ${
            activeFilter === "manual"
              ? "bg-green-500 hover:bg-green-600 text-white border-primary"
              : "border-gray-300 text-gray-700 hover:bg-primary/10"
          }`}
          onClick={() => applyFilter("manual")}
        >
          Manual
        </Button>
        <Button
          size="sm"
          variant={activeFilter === "automatic" ? "default" : "outline"}
          className={`h-8 rounded-full px-3 text-xs sm:text-sm cursor-pointer ${
            activeFilter === "automatic"
              ? "bg-green-500 hover:bg-green-600 text-white border-primary"
              : "border-gray-300 text-gray-700 hover:bg-primary/10"
          }`}
          onClick={() => applyFilter("automatic")}
        >
          Automatic
        </Button>
      </div>
    </div>
  );
}
