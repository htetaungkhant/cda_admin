"use client";

import React, { useState } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Upload, Car, Clock, Link as LinkIcon, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ErrorDisplay } from "@/components/ui/error-display";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAsyncOperation } from "@/hooks/use-auth";
import {
  createInstructorSchema,
  updateInstructorSchema,
  type CreateInstructorFormData,
  type UpdateInstructorFormData,
} from "@/lib/shared/validations";
import { instructorService } from "@/services/client/instructor-service";
import type { Instructor } from "@/types/instructor";

interface InstructorFormProps {
  instructor?: Instructor; // If provided, we're in edit mode
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function InstructorForm({
  instructor,
  onSuccess,
  onCancel,
}: InstructorFormProps) {
  const router = useRouter();
  const isEditMode = !!instructor;

  const { loading, error, execute } = useAsyncOperation();
  const [imagePreview, setImagePreview] = useState<string | null>(
    instructor?.image?.image || null
  );
  const [hasRemovedExistingImage, setHasRemovedExistingImage] = useState(false);

  const form = useForm<CreateInstructorFormData | UpdateInstructorFormData>({
    resolver: zodResolver(
      isEditMode ? updateInstructorSchema : createInstructorSchema
    ),
    defaultValues: {
      ...(isEditMode && { id: instructor.id }),
      name: instructor?.name || "",
      drivingMode: instructor?.drivingMode || "manual",
      description: instructor?.description || "",
      link: instructor?.link || "",
      totalDriveUrl: instructor?.totalDriveUrl || "",
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Update form value
      form.setValue("image", file);

      // Reset removed state since user selected a new image
      setHasRemovedExistingImage(false);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (
    data: CreateInstructorFormData | UpdateInstructorFormData
  ) => {
    // Custom validation for edit mode: if user removed existing image but didn't select new one
    if (isEditMode && hasRemovedExistingImage && !data.image) {
      form.setError("image", {
        type: "manual",
        message: "Please select a new image or keep the existing one",
      });
      return;
    }

    try {
      await execute(async () => {
        let result;
        if (isEditMode) {
          result = await instructorService.updateInstructor(
            data as UpdateInstructorFormData
          );
          toast.success("Instructor updated successfully!");
        } else {
          result = await instructorService.createInstructor(
            data as CreateInstructorFormData
          );
          toast.success("Instructor created successfully!");
        }

        if (onSuccess) {
          onSuccess();
        } else {
          router.push("/instructors");
        }

        return result;
      });
    } catch (error) {
      toast.error(
        `Failed to ${
          isEditMode ? "update" : "create"
        } instructor. Please try again.`
      );
      console.error(
        `Failed to ${isEditMode ? "update" : "create"} instructor:`,
        error
      );
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      router.back();
    }
  };

  return (
    <>
      {/* Error Display */}
      {error && <ErrorDisplay error={error} onDismiss={() => {}} />}

      {/* Form */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#F8B624]" />
            {isEditMode
              ? "Edit Instructor Information"
              : "Instructor Information"}
          </CardTitle>
          <CardDescription>
            {isEditMode
              ? "Update the details for this instructor"
              : "Fill in the details for the new instructor"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter instructor's full name"
                        disabled={loading}
                        className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Driving Mode */}
              <FormField
                control={form.control}
                name="drivingMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Driving Mode
                    </FormLabel>
                    <FormControl>
                      <div className="flex gap-4 md:gap-6 lg:gap-8">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="manual"
                            checked={field.value === "manual"}
                            onChange={() => field.onChange("manual")}
                            disabled={loading}
                            className="w-4 h-4 text-[#F8B624] border-gray-300 focus:ring-[#F8B624]"
                          />
                          <Car className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium">Manual</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="automatic"
                            checked={field.value === "automatic"}
                            onChange={() => field.onChange("automatic")}
                            disabled={loading}
                            className="w-4 h-4 text-[#F8B624] border-gray-300 focus:ring-[#F8B624]"
                          />
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm font-medium">Automatic</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="both"
                            checked={field.value === "both"}
                            onChange={() => field.onChange("both")}
                            disabled={loading}
                            className="w-4 h-4 text-[#F8B624] border-gray-300 focus:ring-[#F8B624]"
                          />
                          <span className="text-sm font-medium">Both</span>
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Description
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Enter a detailed description of the instructor's experience and qualifications"
                        disabled={loading}
                        rows={4}
                        className="focus:ring-[#F8B624] focus:border-[#F8B624] resize-none h-24 lg:h-28"
                      />
                    </FormControl>
                    <p className="text-xs text-gray-500 mt-1">
                      {field.value.length}/1000 characters
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Video Link */}
              <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Video Link
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          {...field}
                          type="url"
                          placeholder="https://youtu.be/example or https://vimeo.com/example"
                          disabled={loading}
                          className="pl-10 focus:ring-[#F8B624] focus:border-[#F8B624]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* totalDriveUrl Link */}
              <FormField
                control={form.control}
                name="totalDriveUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Total Drive URL
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          {...field}
                          type="url"
                          placeholder="https://totaldrive.com/example"
                          disabled={loading}
                          className="pl-10 focus:ring-[#F8B624] focus:border-[#F8B624]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Image Upload */}
              <FormField
                control={form.control}
                name="image"
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                render={({ field: { value, ...field } }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Profile Image{" "}
                      {!isEditMode && <span className="text-red-500">*</span>}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-4">
                        <div className="flex items-center justify-center w-full">
                          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50">
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-4 text-gray-500" />
                              <p className="mb-2 text-sm text-gray-500">
                                <span className="font-semibold">
                                  {isEditMode &&
                                  imagePreview &&
                                  !hasRemovedExistingImage
                                    ? "Click to change image"
                                    : "Click to upload"}
                                </span>
                              </p>
                              <p className="text-xs text-gray-500">
                                PNG, JPG, JPEG or WebP (MAX. 5MB)
                              </p>
                            </div>
                            <input
                              {...field}
                              value={undefined}
                              type="file"
                              accept="image/jpeg,image/jpg,image/png,image/webp"
                              onChange={handleImageChange}
                              disabled={loading}
                              className="hidden"
                            />
                          </label>
                        </div>

                        {/* Image Preview */}
                        {imagePreview && (
                          <div className="flex justify-center">
                            <div className="relative">
                              <Image
                                src={imagePreview}
                                alt="Preview"
                                width={128}
                                height={128}
                                className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                                unoptimized
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  setImagePreview(null);
                                  setHasRemovedExistingImage(true);
                                  form.resetField("image");
                                }}
                                disabled={loading}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 disabled:opacity-50"
                              >
                                ×
                              </button>
                            </div>
                          </div>
                        )}

                        {isEditMode &&
                          hasRemovedExistingImage &&
                          !imagePreview && (
                            <p className="text-xs text-orange-600 text-center font-medium">
                              You have removed the existing image. Please select
                              a new image.
                            </p>
                          )}

                        {isEditMode &&
                          !hasRemovedExistingImage &&
                          imagePreview && (
                            <p className="text-xs text-gray-500 text-center">
                              Current image will be kept if no new image is
                              uploaded
                            </p>
                          )}
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-6 border-t">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  disabled={loading}
                  className="cursor-pointer px-6"
                >
                  Go Back
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="cursor-pointer px-6 bg-[#F8B624] hover:bg-[#F8B624]/90 text-black font-medium"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      {isEditMode ? "Updating..." : "Creating..."}
                    </div>
                  ) : isEditMode ? (
                    "Update Instructor"
                  ) : (
                    "Create Instructor"
                  )}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </>
  );
}
