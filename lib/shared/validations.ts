import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email format'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

export const createInstructorSchema = z.object({
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  drivingMode: z.enum(['manual', 'automatic'], {
    message: 'Please select either manual or automatic',
  }),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description must be less than 1000 characters'),
  link: z
    .string()
    .min(1, 'Video link is required')
    .url('Please enter a valid URL'),
  image: z
    .instanceof(File, { message: 'Please select an image file' })
    .refine((file) => file.size <= 5 * 1024 * 1024, 'Image must be less than 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type),
      'Only JPEG, PNG, and WebP images are allowed'
    ),
});

export const updateInstructorSchema = z.object({
  id: z.string().min(1, 'Instructor ID is required'),
  name: z
    .string()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  drivingMode: z.enum(['manual', 'automatic'], {
    message: 'Please select either manual or automatic',
  }),
  description: z
    .string()
    .min(1, 'Description is required')
    .max(1000, 'Description must be less than 1000 characters'),
  link: z
    .string()
    .min(1, 'Video link is required')
    .url('Please enter a valid URL'),
  image: z
    .instanceof(File, { message: 'Please select an image file' })
    .refine((file) => file.size <= 5 * 1024 * 1024, 'Image must be less than 5MB')
    .refine(
      (file) => ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type),
      'Only JPEG, PNG, and WebP images are allowed'
    )
    .optional(), // Make image optional for updates
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RefreshTokenData = z.infer<typeof refreshTokenSchema>;
export type CreateInstructorFormData = z.infer<typeof createInstructorSchema>;
export type UpdateInstructorFormData = z.infer<typeof updateInstructorSchema>;
