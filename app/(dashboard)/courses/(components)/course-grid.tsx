import React from "react";

import Link from "next/link";

import { Edit, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, primaryPriceLabel, secondaryPriceLabel } from "@/lib/shared/utils";
import type { Course } from "@/types/course";

import { DeleteCourseDialog } from "./delete-course-dialog";

interface CourseGridProps {
  courses: Course[];
  onCourseDeleted?: () => void;
}

export function CourseGrid({ courses, onCourseDeleted }: CourseGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.isArray(courses) &&
        courses.map((course) => (
          <Card
            key={course.id}
            className="pb-3 hover:border-primary transition-colors gap-3"
          >
            <CardHeader className="pb-3 gap-1">
              <CardTitle className="text-lg font-semibold transition-colors uppercase">
                {course.name}
              </CardTitle>
              <CardDescription
                className={cn(
                  "capitalize",
                  course.drivingMode === "manual" && "text-yellow-500",
                  course.drivingMode === "automatic" && "text-green-500"
                )}
              >
                {course.drivingMode}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col justify-end pb-0">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Category:</span>
                  <span
                    className={cn(
                      "text-sm font-medium capitalize"
                      // course.category === "intensive"
                      //   ? "text-red-600"
                      //   : course.category === "bulk booking"
                      //   ? "text-blue-600"
                      //   : "text-green-600"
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
                    {new Intl.NumberFormat("en-GB", {
                      style: "currency",
                      currency: "GBP",
                    }).format(course.primaryPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">
                    {secondaryPriceLabel(course.category)}:
                  </span>
                  <span className="text-sm font-medium">
                    {new Intl.NumberFormat("en-GB", {
                      style: "currency",
                      currency: "GBP",
                    }).format(course.secondaryPrice)}
                  </span>
                </div>
              </div>
            </CardContent>

            {/* Action Buttons at Bottom */}
            <div className="px-6">
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <Link href={`/courses/${course.id}`}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="cursor-pointer text-blue-600 border-blue-200 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-300"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </Link>
                <DeleteCourseDialog course={course} onSuccess={onCourseDeleted}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="cursor-pointer text-red-600 border-red-200 hover:text-red-700 hover:bg-red-50 hover:border-red-300"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </DeleteCourseDialog>
              </div>
            </div>
          </Card>
        ))}

      {/* Add New Course Card */}
      <AddCourseCard />
    </div>
  );
}

function AddCourseCard() {
  return (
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
  );
}
