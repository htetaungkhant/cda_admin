"use client";

import React, { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import { Plus, Trash, Pen } from "lucide-react";
import { GiCarWheel } from "react-icons/gi";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";
import { useAsyncOperation } from "@/hooks/use-auth";
import { instructorService } from "@/services/client/instructor-service";
import type { Instructor } from "@/types/instructor";

import { InstructorFilter } from "./instructor-filter";

interface InstructorListProps {
  initialInstructors: Instructor[];
}

export function InstructorList({ initialInstructors }: InstructorListProps) {
  const [filteredInstructors, setFilteredInstructors] =
    useState<Instructor[]>(initialInstructors);
  const [instructors, setInstructors] =
    useState<Instructor[]>(initialInstructors);

  const handleFilterChange = (instructors: Instructor[]) => {
    setFilteredInstructors(instructors);
  };

  const handleDeleteInstructor = (instructorId: string) => {
    // Remove from both the main list and filtered list
    const updatedInstructors = instructors.filter(
      (instructor) => instructor.id !== instructorId
    );
    setInstructors(
      updatedInstructors.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      })
    );
    setFilteredInstructors((prev) =>
      prev
        .filter((instructor) => instructor.id !== instructorId)
        .sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        })
    );
    toast.success("Instructor deleted successfully");
  };

  return (
    <>
      {/* Instructor Type Toggle */}
      <InstructorFilter
        instructors={instructors}
        onFilterChange={handleFilterChange}
      />

      {/* Instructors Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
        {/* Add Instructor Card */}
        <AddInstructorCard />

        {filteredInstructors.map((instructor) => (
          <InstructorCard
            key={instructor.id}
            instructor={instructor}
            onDelete={handleDeleteInstructor}
          />
        ))}
      </div>
    </>
  );
}

interface InstructorCardProps {
  instructor: Instructor;
  onDelete: (instructorId: string) => void;
}

function InstructorCard({ instructor, onDelete }: InstructorCardProps) {
  const { loading, execute } = useAsyncOperation();

  const handleDelete = async () => {
    try {
      await execute(async () => {
        await instructorService.deleteInstructor(instructor.id);
        onDelete(instructor.id);
      });
    } catch (error) {
      console.error("Failed to delete instructor:", error);
    }
  };

  return (
    <div
      className={
        "p-2 flex flex-col gap-4 border border-primary shadow-[0px_4px_8px_0px_rgba(0,0,0,0.25)] bg-white first:ml-0 transform transition-all duration-500 rounded-2xl sm:rounded-3xl"
      }
    >
      <div className="h-40 min-sm:h-60">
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
            {instructor.drivingMode === "both"
              ? "Automatic & Manual"
              : instructor.drivingMode === "manual"
              ? "Manual Instructor"
              : "Automatic Instructor"}
          </span>
        </p>
        <div className="text-[8px] lg:text-xs font-medium rounded-4xl flex justify-between items-center gap-2 sm:gap-3 xl:gap-6 px-3 py-1.5 bg-primary">
          <span>MODIFY PROFILE</span>
          <div className="flex gap-2">
            <Link
              href={`/instructors/${instructor.id}`}
              className="cursor-pointer w-5 h-5 lg:w-6 lg:h-6 p-1 border rounded-full border-black text-black hover:bg-black hover:text-white transition-colors duration-200"
              title="Edit instructor"
            >
              <Pen className="w-full h-full" />
            </Link>

            {/* Delete Confirmation Dialog */}
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button
                  className="cursor-pointer w-5 h-5 lg:w-6 lg:h-6 p-1 border rounded-full border-black text-black hover:bg-red-500 hover:text-white hover:border-red-500 transition-colors duration-200"
                  title="Delete instructor"
                  disabled={loading}
                >
                  <Trash className="w-full h-full" />
                </button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Instructor</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete{" "}
                    <strong>{instructor.name}</strong>? This action cannot be
                    undone and will permanently remove the instructor from the
                    system.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={loading}>
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={loading}
                    className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
                  >
                    {loading ? "Deleting..." : "Delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddInstructorCard() {
  return (
    <Link href="/instructors/create">
      <Card className="overflow-hidden py-0 sm:py-6 h-full rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 border-2 border-dashed border-[#F8B624]/50 hover:border-[#F8B624] cursor-pointer group">
        <CardContent className="flex flex-col items-center justify-center h-full sm:min-h-[300px] p-6 text-center">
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
