"use client";

import React, { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { Plus } from "lucide-react";
import { GiCarWheel } from "react-icons/gi";

import { Card, CardContent } from "@/components/ui/card";
import type { Instructor } from "@/types/instructor";

import { InstructorFilter } from "./instructor-filter";

interface InstructorListProps {
  initialInstructors: Instructor[];
}

export function InstructorList({ initialInstructors }: InstructorListProps) {
  const [filteredInstructors, setFilteredInstructors] =
    useState<Instructor[]>(initialInstructors);

  const handleFilterChange = (instructors: Instructor[]) => {
    setFilteredInstructors(instructors);
  };

  return (
    <>
      {/* Instructor Type Toggle */}
      <InstructorFilter
        instructors={initialInstructors}
        onFilterChange={handleFilterChange}
      />

      {/* Instructors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredInstructors.map((instructor) => (
          <InstructorCard key={instructor.id} instructor={instructor} />
        ))}

        {/* Add Instructor Card */}
        <AddInstructorCard />
      </div>
    </>
  );
}

interface InstructorCardProps {
  instructor: Instructor;
}

function InstructorCard({ instructor }: InstructorCardProps) {
  return (
    <>
      <div
        className={
          "p-2 flex flex-col gap-4 border border-primary shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] bg-white first:ml-0 transform transition-all duration-500 rounded-2xl sm:rounded-3xl"
        }
      >
        <div className="h-40 min-sm:h-76">
          <Image
            src={instructor.image.image}
            width={128}
            height={128}
            alt={instructor.name}
            className="w-full h-full object-cover rounded-t-2xl"
          />
        </div>
        <div className="flex-1 flex flex-col gap-1 sm:px-2">
          <h3 className="font-semibold text-sm line-clamp-1">
            {instructor.name}
          </h3>
          <p className="font-medium text-gray-600 flex items-center gap-1">
            <GiCarWheel className="inline-block text-primary w-4 h-4" />
            <span className="whitespace-nowrap line-clamp-1 text-[10px] min-[375px]:text-xs min-sm:text-sm">
              {instructor.drivingMode === "manual"
                ? "Manual Instructor"
                : "Automatic Instructor"}
            </span>
          </p>
          <div className="flex justify-center gap-2 sm:gap-3 xl:gap-6 py-2"></div>
        </div>
      </div>
    </>
  );
}

function AddInstructorCard() {
  return (
    <Link href="/instructors/create">
      <Card className="overflow-hidden h-full rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border-2 border-dashed border-[#F8B624]/50 hover:border-[#F8B624] cursor-pointer group">
        <CardContent className="flex flex-col items-center justify-center h-full min-h-[300px] p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#F8B624] group-hover:bg-[#F8B624]/90 transition-colors duration-200 flex items-center justify-center mb-4">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-[#F8B624] group-hover:text-[#F8B624]/80 transition-colors duration-200">
            Add Instructor
          </h3>
          <p className="text-gray-600 mt-2 text-sm">
            Click to add a new driving instructor
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
