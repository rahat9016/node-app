import { z } from 'zod';
export const createTeacherZodSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: 'Name is required',
      })
      .min(3, 'Name must be at least 3 characters long'),
    position: z
      .string({
        required_error: 'Position is required',
      })
      .min(2, 'Position must be at least 2 characters long'),
    dateOfJoining: z
      .string({
        required_error: 'Date of joining is required',
      })
      .refine(val => !isNaN(Date.parse(val)), {
        message: 'Invalid date format',
      }),
    email: z.string().email('Invalid email address').optional(),
     mobile: z.string({ required_error: 'Mobile number is required' })
      .min(8, 'Mobile number must be at least 8 digits')
      .max(15, 'Mobile number must be at most 15 digits'),
    department: z
      .string({
        required_error: 'Department ID is required',
      })
      .regex(/^[0-9a-fA-F]{24}$/, 'Invalid department ID'),
  }),
});

export const updateTeacherZodSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    position: z.string().optional(),
    dateOfJoining: z.string().optional(),
    email: z.string().email('Invalid email address').optional().or(z.literal('')),
    mobile: z.string().optional(),
    department: z.string().optional(),
    image: z.string().optional(),
  }),
});

export const TeacherValidation = {
  createTeacherZodSchema,
  updateTeacherZodSchema,
};
