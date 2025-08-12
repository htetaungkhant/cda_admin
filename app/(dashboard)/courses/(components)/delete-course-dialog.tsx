"use client";

import React from "react";

import { Trash2 } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { useAsyncOperation } from "@/hooks/use-auth";
import { courseService } from "@/services/client/course-service";
import type { Course } from "@/types/course";

interface DeleteCourseDialogProps {
  course: Course;
  onSuccess?: (deletedCourseId?: string) => void;
  children?: React.ReactNode;
}

export function DeleteCourseDialog({
  course,
  onSuccess,
  children,
}: DeleteCourseDialogProps) {
  const { loading, execute } = useAsyncOperation();

  const handleDelete = async () => {
    try {
      await execute(async () => {
        await courseService.deleteCourse(course.id);
        toast.success(`Course "${course.name}" deleted successfully!`);

  if (onSuccess) onSuccess(course.id);
      });
    } catch (error) {
      toast.error("Failed to delete course. Please try again.");
      console.error("Failed to delete course:", error);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {children || (
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        )}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-red-600" />
            Delete Course
          </AlertDialogTitle>
          <AlertDialogDescription className="text-left">
            Are you sure you want to delete the course{" "}
            <span className="font-semibold">&ldquo;{course.name}&rdquo;</span>?
            <br />
            <br />
            This action cannot be undone. All course data and associated
            information will be permanently removed from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 focus:ring-red-600"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Deleting...
              </div>
            ) : (
              <>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Course
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
