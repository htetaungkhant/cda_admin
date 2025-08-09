import { notFound } from "next/navigation";

import { instructorService } from "@/services/server/instructor-service";
import type { Instructor } from "@/types/instructor";

import { InstructorForm } from "../(components)/instructor-form";

export const dynamic = 'force-dynamic';

interface EditInstructorPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditInstructorPage({
  params,
}: EditInstructorPageProps) {
  // Await params in Next.js 15
  const { id } = await params;
  
  // Fetch the instructor data
  let instructor: Instructor | undefined;
  try {
    const instructors = await instructorService.getAllInstructors();
    instructor = instructors.find((inst: Instructor) => inst.id === id);
    
    if (!instructor) {
      notFound();
    }
  } catch (error) {
    console.error("Failed to fetch instructor:", error);
    notFound();
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Edit Instructor Information
          </h1>
        </div>
      </div>

      {/* Form Component */}
      <InstructorForm instructor={instructor} />
    </div>
  );
}
