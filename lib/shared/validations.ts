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

export type LoginFormData = z.infer<typeof loginSchema>;
export type RefreshTokenData = z.infer<typeof refreshTokenSchema>;

export const createInstructorSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  drivingMode: z.enum(["manual", "automatic", "both"], {
    message: "Please select either manual or automatic",
  }),
  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  link: z
    .union([z.string().url("Please enter a valid URL"), z.literal("")])
    .optional(),
  totalDriveUrl: z
    .union([z.string().url("Please enter a valid URL"), z.literal("")])
    .optional(),
  // totalDriveUrl: z
  //   .string()
  //   .min(1, "Total drive URL is required")
  //   .url("Please enter a valid URL"),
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
  drivingMode: z.enum(["manual", "automatic", "both"], {
    message: "Please select either manual or automatic",
  }),
  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be less than 1000 characters"),
  link: z
    .union([z.string().url("Please enter a valid URL"), z.literal("")])
    .optional(),
  totalDriveUrl: z
    .union([z.string().url("Please enter a valid URL"), z.literal("")])
    .optional(),
  // totalDriveUrl: z
  //   .string()
  //   .min(1, "Total drive URL is required")
  //   .url("Please enter a valid URL"),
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

export type CreateInstructorFormData = z.infer<typeof createInstructorSchema>;
export type UpdateInstructorFormData = z.infer<typeof updateInstructorSchema>;

// Course validation schemas
export const courseSchema = z
  .object({
    name: z
      .string()
      .min(1, "Course name is required")
      .refine((val) => val.trim().length > 0, "Course name is required")
      .max(100, "Course name must be less than 100 characters"),
    category: z.enum(["intensive", "bulk booking", "standard"], {
      message: "Please select a valid category",
    }),
    drivingMode: z.enum(["manual", "automatic", "both"], {
      message: "Please select either manual or automatic",
    }),
    descriptionList: z
      .array(z.string())
      .min(1, "At least one description is required")
      .refine(
        (arr) => arr.some((desc) => desc.trim().length > 0),
        "At least one description must be filled"
      ),
    primaryPrice: z.number().min(1, "Primary price must be a positive number"),
    secondaryPrice: z
      .number()
      .min(1, "Secondary price must be a positive number"),
    // Optional fields for intensive courses (can be null when not used)
    suitability: z.string().nullable().optional(),
    experience: z.string().nullable().optional(),
    duration: z.string().nullable().optional(),
    timeInHours: z.number().nullable().optional(),
    cardColor: z
      .enum(["white", "gold", "silver", "bronze"])
      .nullable()
      .optional(),
  })
  .refine(
    (data) => {
      // If category is intensive, make these fields required
      if (data.category === "intensive") {
        return (
          data.suitability &&
          data.suitability.trim().length > 0 &&
          data.experience &&
          data.experience.trim().length > 0 &&
          data.duration &&
          data.duration.trim().length > 0 &&
          data.timeInHours != null &&
          data.timeInHours > 0 &&
          data.cardColor
        );
      }
      return true;
    },
    {
      message:
        'Intensive courses require "Course Suitability", "Experience Level", "Course Duration", "Course Timing", and "Card Color". Course Timing must be a positive number.',
      path: ["category"],
    }
  );

export type CourseFormData = z.infer<typeof courseSchema>;

export const contactSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  mobileNumber: z
    .object({
      phone: z.string().min(10, {
        message: "Please enter a valid mobile number.",
      }),
      dialCode: z.string().min(1, {
        message: "Please enter a valid dial code.",
      }),
    })
    .refine((value) => value.phone.length >= 10, {
      message: "Please enter a valid mobile number.",
    }),
  emailId: z.string().email({
    message: "Please enter a valid email address.",
  }),
  course: z.string().min(1, {
    message: "Please select a course.",
  }),
  message: z.string().min(20, {
    message: "Message must be at least 20 characters.",
  }),
  agreeToTerms: z.boolean().refine((value) => value === true, {
    message: "You must agree to the terms and conditions.",
  }),
});

export type ContactFormData = z.infer<typeof contactSchema>;
