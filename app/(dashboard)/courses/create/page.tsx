import React from "react";

import { CreateCourseForm } from "../(components)/create-course-form";

export default function CreateCoursePage() {
  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Create New Course
          </h1>
        </div>
      </div>

      {/* Form Component */}
      <CreateCourseForm />
    </div>
  );
}
