import { z } from 'zod';

export const createOfficeStaffZodSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Title is required'),
    designation: z.string().min(1, 'Description is required'),
    activeStatus: z.boolean().optional(),
  }),
});

export const updateOfficeStaffZodSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    designation: z.string().optional(),
    activeStatus: z.boolean().optional(),
  }),
});
export const OfficeStaffValidation = {
  createOfficeStaffZodSchema,
  updateOfficeStaffZodSchema,
};
