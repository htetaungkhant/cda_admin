import React from "react";

import { CourseForm } from "../(components)/course-form";

export default function CreateCoursePage() {
  return (
    <div className="space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Create New Course
          </h1>
          <p className="text-gray-600 mt-1">
            Add a new driving course to the system
          </p>
        </div>
      </div>

      {/* Form Component */}
      <CourseForm />
    </div>
  );
}
