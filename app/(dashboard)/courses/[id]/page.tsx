import { notFound } from "next/navigation";

import { courseService } from "@/services/server/course-service";

import { EditCourseForm } from "../(components)/edit-course-form";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCoursePage({ params }: PageProps) {
  const { id } = await params;
  const course = await courseService.getCourseById(id);

  if (!course) {
    notFound();
  }

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Edit Course</h1>
        </div>
      </div>

      {/* Form Component */}
      <EditCourseForm course={course} />
    </div>
  );
}
