"use client";

import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Instructor } from "@/types/instructor";

type DrivingMode = "all" | "manual" | "automatic";

interface InstructorFilterProps {
  instructors: Instructor[];
  onFilterChange: (filteredInstructors: Instructor[]) => void;
}

export function InstructorFilter({
  instructors,
  onFilterChange,
}: InstructorFilterProps) {
  const [activeFilter, setActiveFilter] = useState<DrivingMode>("all");

  const handleFilterChange = (mode: DrivingMode) => {
    setActiveFilter(mode);

    let filteredInstructors: Instructor[];
    if (mode === "all") {
      filteredInstructors = instructors;
    } else {
      filteredInstructors = instructors.filter(
        (instructor) => instructor.drivingMode === mode
      );
    }

    onFilterChange(filteredInstructors);
  };

  return (
    <div className="px-4 py-2 grid grid-cols-2 gap-2 font-bold bg-white shadow-[4px_1px_12px_0px_rgba(0,0,0,0.25)] rounded-xl max-lg:p-2 max-lg:mt-4">
      <Button
        variant={activeFilter === "manual" ? "default" : "outline"}
        className={`text-[8px] min-[375px]:text-[10px] min-sm:text-xs min-md:text-sm min-lg:text-base p-1.5 max-lg:p-1 rounded-lg whitespace-nowrap cursor-pointer hover:shadow-md max-lg:rounded-md transition-colors duration-200 ${
          activeFilter === "manual"
            ? "bg-primary hover:bg-primary/90 text-white border-primary"
            : "text-[#1B1919CC] border border-black hover:bg-primary/10"
        }`}
        onClick={() =>
          handleFilterChange(activeFilter !== "manual" ? "manual" : "all")
        }
      >
        MANUAL INSTRUCTORS
      </Button>
      <Button
        variant={activeFilter === "automatic" ? "default" : "outline"}
        className={`text-[8px] min-[375px]:text-[10px] min-sm:text-xs min-md:text-sm min-lg:text-base p-1.5 max-lg:p-1 rounded-lg whitespace-nowrap cursor-pointer hover:shadow-md max-lg:rounded-md transition-colors duration-200 ${
          activeFilter === "automatic"
            ? "bg-primary hover:bg-primary/90 text-white border-primary"
            : "text-[#1B1919CC] border border-black hover:bg-primary/10"
        }`}
        onClick={() =>
          handleFilterChange(activeFilter !== "automatic" ? "automatic" : "all")
        }
      >
        AUTOMATIC INSTRUCTORS
      </Button>
    </div>
  );
}
