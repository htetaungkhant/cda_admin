import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, "Refresh token is required"),
});

export const createInstructorSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  drivingMode: z.enum(["manual", "automatic"], {
    message: "Please select either manual or automatic",
  }),
  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  link: z
    .string()
    .min(1, "Video link is required")
    .url("Please enter a valid URL"),
  image: z
    .instanceof(File, { message: "Please select an image file" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "Image must be less than 5MB"
    )
    .refine(
      (file) =>
        ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
          file.type
        ),
      "Only JPEG, PNG, and WebP images are allowed"
    ),
});

export const updateInstructorSchema = z.object({
  id: z.string().min(1, "Instructor ID is required"),
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  drivingMode: z.enum(["manual", "automatic"], {
    message: "Please select either manual or automatic",
  }),
  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  link: z
    .string()
    .min(1, "Video link is required")
    .url("Please enter a valid URL"),
  image: z
    .instanceof(File, { message: "Please select an image file" })
    .refine(
      (file) => file.size <= 5 * 1024 * 1024,
      "Image must be less than 5MB"
    )
    .refine(
      (file) =>
        ["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(
          file.type
        ),
      "Only JPEG, PNG, and WebP images are allowed"
    )
    .optional(), // Make image optional for updates
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RefreshTokenData = z.infer<typeof refreshTokenSchema>;
export type CreateInstructorFormData = z.infer<typeof createInstructorSchema>;
export type UpdateInstructorFormData = z.infer<typeof updateInstructorSchema>;

// Course validation schemas
export const createCourseSchema = z
  .object({
    name: z
      .string()
      .min(1, "Course name is required")
      .max(100, "Course name must be less than 100 characters"),
    category: z.enum(["intensive", "bulk booking", "standard"], {
      message: "Please select a valid category",
    }),
    drivingMode: z.enum(["manual", "automatic"], {
      message: "Please select either manual or automatic",
    }),
    descriptionList: z
      .array(z.string())
      .min(1, "At least one description is required")
      .refine(
        (arr) => arr.some((desc) => desc.trim().length > 0),
        "At least one description must be filled"
      ),
    primaryPrice: z.number().min(0, "Primary price must be a positive number"),
    secondaryPrice: z
      .number()
      .min(0, "Secondary price must be a positive number"),
    // Optional fields for intensive courses
    suitability: z.string().optional(),
    experience: z.string().optional(),
    duration: z.string().optional(),
    timeInHours: z.number().min(0).optional(),
    cardColor: z.enum(["white", "gold", "silver", "bronze"]).optional(),
  })
  .refine(
    (data) => {
      // If category is intensive, make these fields required
      if (data.category === "intensive") {
        return (
          data.suitability &&
          data.experience &&
          data.duration &&
          data.timeInHours !== undefined &&
          data.cardColor
        );
      }
      return true;
    },
    {
      message:
        'Intensive courses require "Course Suitability", "Experience Level", "Course Duration", "Course Timing", and "Card Color"',
      path: ["category"],
    }
  );

export type CreateCourseFormData = z.infer<typeof createCourseSchema>;
