"use client";

import React, { useState, useEffect } from "react";

import { useRouter } from "next/navigation";

import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X, BookOpen, Clock, Car } from "lucide-react";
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
import { Combobox } from "@/components/ui/combobox";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAsyncOperation } from "@/hooks/use-auth";
import { cn } from "@/lib/shared/utils";
import {
  createCourseSchema,
  type CreateCourseFormData,
} from "@/lib/shared/validations";
import { courseService } from "@/services/client/course-service";

interface CourseFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function CreateCourseForm({ onSuccess, onCancel }: CourseFormProps) {
  const router = useRouter();
  const { loading, error, execute } = useAsyncOperation();
  const [descriptions, setDescriptions] = useState<string[]>([""]);

  const form = useForm<CreateCourseFormData>({
    resolver: zodResolver(createCourseSchema),
    defaultValues: {
      name: "",
      category: "intensive" as const,
      drivingMode: "manual" as const,
      descriptionList: [""],
      primaryPrice: 0,
      secondaryPrice: 0,
      suitability: "",
      experience: "",
      duration: "",
      timeInHours: 0,
      cardColor: "white" as const,
    },
  });

  // Sync form descriptionList with local state on mount
  useEffect(() => {
    form.setValue("descriptionList", descriptions);
  }, [form, descriptions]);

  const watchedCategory = form.watch("category");
  const isIntensive = watchedCategory === "intensive";

  // Reset intensive-related fields when category changes
  useEffect(() => {
    form.setValue("suitability", "");
    form.setValue("experience", "");
    form.setValue("duration", "");
    form.setValue("timeInHours", 0);
    form.setValue("cardColor", "white");
  }, [watchedCategory, form]);

  const onSubmit = async (data: CreateCourseFormData) => {
    try {
      // Update descriptionList with current descriptions
      const updatedData = {
        ...data,
        descriptionList: descriptions.filter((desc) => desc.trim() !== ""),
      };

      if (isIntensive) {
        // keep all fields
      } else {
        // set intensive-only fields to null for non-intensive categories
        updatedData.suitability = null;
        updatedData.experience = null;
        updatedData.duration = null;
        updatedData.timeInHours = null;
        updatedData.cardColor = null;
      }

      await execute(async () => {
        const result = await courseService.createCourse(updatedData);
        toast.success("Course created successfully!");

        if (onSuccess) {
          onSuccess();
        } else {
          router.push("/courses");
        }

        return result;
      });
    } catch (error) {
      toast.error("Failed to create course. Please try again.");
      console.error("Failed to create course:", error);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      router.back();
    }
  };

  const addDescription = () => {
    const newDescriptions = [...descriptions, ""];
    setDescriptions(newDescriptions);

    // Update the form's descriptionList field
    form.setValue("descriptionList", newDescriptions);
  };

  const removeDescription = (index: number) => {
    if (descriptions.length > 1) {
      const newDescriptions = descriptions.filter((_, i) => i !== index);
      setDescriptions(newDescriptions);

      // Update the form's descriptionList field and trigger validation
      form.setValue("descriptionList", newDescriptions);
      form.trigger("descriptionList");
    }
  };

  const updateDescription = (index: number, value: string) => {
    const newDescriptions = [...descriptions];
    newDescriptions[index] = value;
    setDescriptions(newDescriptions);

    // Update the form's descriptionList field to trigger validation
    form.setValue("descriptionList", newDescriptions);
    form.trigger("descriptionList");
  };

  return (
    <>
      {/* Error Display */}
      {error && <ErrorDisplay error={error} onDismiss={() => {}} />}

      {/* Form */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[#F8B624]" />
            Course Information
          </CardTitle>
          <CardDescription>
            Fill in the details for the new course
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Course Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Course Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Enter Course Name"
                        disabled={loading}
                        className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Course Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Course Category
                    </FormLabel>
                    <FormControl>
                      <Combobox
                        options={[
                          { value: "intensive", label: "Intensive" },
                          { value: "bulk booking", label: "Bulk Booking" },
                          { value: "standard", label: "Standard" },
                        ]}
                        value={field.value}
                        onValueChange={field.onChange}
                        placeholder="Select Category"
                        searchPlaceholder="Search categories..."
                        emptyMessage="No category found."
                        disabled={loading}
                        className="w-fit min-w-52 focus:ring-[#F8B624] focus:border-[#F8B624]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Mode of Driving */}
              <FormField
                control={form.control}
                name="drivingMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-gray-700">
                      Mode Of Driving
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
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700">
                    Description
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addDescription}
                    disabled={loading}
                    className="flex items-center gap-1"
                  >
                    <Plus className="h-4 w-4" />
                    Add
                  </Button>
                </div>
                {descriptions.map((description, index) => (
                  <div key={index} className="flex gap-2">
                    <div className="flex-1">
                      <Textarea
                        value={description}
                        onChange={(e) =>
                          updateDescription(index, e.target.value)
                        }
                        placeholder="Enter Description"
                        disabled={loading}
                        rows={3}
                        className="focus:ring-[#F8B624] focus:border-[#F8B624] resize-none"
                      />
                    </div>
                    {descriptions.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeDescription(index)}
                        disabled={loading}
                        className="mt-0 h-10 px-2"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                {/* Show validation error for description list */}
                {form.formState.errors.descriptionList && (
                  <p className="text-sm text-red-600 mt-1">
                    {form.formState.errors.descriptionList.message}
                  </p>
                )}
              </div>

              {/* Intensive Course Fields */}
              {isIntensive && (
                <>
                  {/* Course Suitability */}
                  <FormField
                    control={form.control}
                    name="suitability"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700">
                          Course Suitability
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value ?? ""}
                            placeholder="Enter Course Suitability"
                            disabled={loading}
                            className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Experience Level */}
                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700">
                          Experience Level
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value ?? ""}
                            placeholder="Enter Experience Level"
                            disabled={loading}
                            className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Course Duration */}
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700">
                          Course Duration
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            value={field.value ?? ""}
                            placeholder="Enter Course Duration"
                            disabled={loading}
                            className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Course Timing */}
                  <FormField
                    control={form.control}
                    name="timeInHours"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700">
                          Course Timing (Hours)
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter Course Timing"
                            disabled={loading}
                            className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                            value={field.value ?? ""}
                            onChange={(e) =>
                              field.onChange(
                                e.target.value === ""
                                  ? null
                                  : Number(e.target.value)
                              )
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Card Color */}
                  <FormField
                    control={form.control}
                    name="cardColor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-gray-700">
                          Card Color
                        </FormLabel>
                        <FormControl>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {["white", "gold", "silver", "bronze"].map(
                              (color) => (
                                <label
                                  key={color}
                                  className={cn(
                                    "flex items-center gap-2 cursor-pointer border p-2 rounded-md",
                                    color === "bronze" &&
                                      "bg-gradient-to-r from-[#DBAB7E] to-[#CD7F32]",
                                    color === "extended" &&
                                      "bg-gradient-to-r from-[#A8A9AD] to-[#C0C0C0]",
                                    color === "silver" &&
                                      "bg-gradient-to-r from-[#A8A9AD] to-[#C0C0C0]",
                                    color === "gold" &&
                                      "bg-gradient-to-r from-[#FFB700] to-[#FFD700]"
                                  )}
                                >
                                  <input
                                    type="radio"
                                    name="cardColor"
                                    value={color}
                                    checked={field.value === color}
                                    onChange={() => field.onChange(color)}
                                    disabled={loading}
                                    className="w-4 h-4 text-[#F8B624] border-gray-300 focus:ring-[#F8B624]"
                                  />
                                  <span className="text-sm font-medium capitalize">
                                    {color}
                                  </span>
                                </label>
                              )
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              {/* Price Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <FormField
                  control={form.control}
                  name="primaryPrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {isIntensive
                          ? "Price (Includes Practical Test)"
                          : watchedCategory === "bulk booking"
                          ? "Price"
                          : "Price (Weekdays)"}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Enter Price"
                          disabled={loading}
                          className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === ""
                                ? null
                                : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="secondaryPrice"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-gray-700">
                        {isIntensive
                          ? "Price (Without Practical Test)"
                          : watchedCategory === "bulk booking"
                          ? "Price (You Save)"
                          : "Price (Weekends & Evenings)"}
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Enter Price"
                          disabled={loading}
                          className="focus:ring-[#F8B624] focus:border-[#F8B624]"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(
                              e.target.value === ""
                                ? null
                                : Number(e.target.value)
                            )
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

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
                      Creating...
                    </div>
                  ) : (
                    "Create Course"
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
