import React from "react";

import Link from "next/link";

import { Plus } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, primaryPriceLabel, secondaryPriceLabel } from "@/lib/shared/utils";
import type { Course } from "@/types/course";

interface CourseGridProps {
  courses: Course[];
}

export function CourseGrid({ courses }: CourseGridProps) {
  if (courses.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 text-gray-700 px-4 py-3 rounded-lg text-center">
        No courses available at the moment.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {courses.map((course) => (
        <Link key={course.id} href={`/courses/${course.id}`} className="group">
          <Card className="hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                {course.name}
              </CardTitle>
              <CardDescription className="capitalize">
                {course.drivingMode}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Category:</span>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      course.category === "intensive"
                        ? "text-red-600"
                        : course.category === "bulk booking"
                        ? "text-blue-600"
                        : "text-green-600"
                    )}
                  >
                    {course.category}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {primaryPriceLabel(course.category)}:
                  </span>
                  <span className="text-sm font-medium">
                    £{course.primaryPrice}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {secondaryPriceLabel(course.category)}:
                  </span>
                  <span className="text-sm font-medium">
                    £{course.secondaryPrice}
                  </span>
                </div>

                {/* Show additional fields if they exist */}
                {/* {course.timeInHours && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Duration:</span>
                  <span className="text-sm font-medium">
                    {course.timeInHours} hours
                  </span>
                </div>
              )} */}

                {/* Show experience requirement if it exists */}
                {/* {course.experience && (
                <div className="pt-2 border-t">
                  <span className="text-xs text-gray-500">
                    Required: {course.experience}
                  </span>
                </div>
              )} */}

                {/* Show description list if it exists */}
                {/* {course.descriptionList && course.descriptionList.length > 0 && (
                <div className="pt-2 border-t">
                  <span className="text-xs text-gray-600 block mb-1">
                    Description:
                  </span>
                  <ul className="text-xs text-gray-500 space-y-1">
                    {course.descriptionList.map((desc, index) => (
                      <li key={index}>• {desc}</li>
                    ))}
                  </ul>
                </div>
              )} */}
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}

      {/* Add New Course Card */}
      <Link href="/courses/create" className="group">
        <Card className="h-full border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer">
          <CardContent className="flex flex-col items-center justify-center h-full text-gray-500 group-hover:text-primary transition-colors">
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                <Plus className="w-6 h-6" />
              </div>
              <div className="text-center">
                <p className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                  Add New Course
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Create a new driving course
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}
