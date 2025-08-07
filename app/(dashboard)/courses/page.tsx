import React from "react";

import { CoursesList } from "./(components)/courses-list";

export default function CoursesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
        <p className="text-gray-600 mt-2">
          Manage driving courses and lesson packages
        </p>
      </div>

      {/* Course List Component */}
      <CoursesList />
    </div>
  );
}
