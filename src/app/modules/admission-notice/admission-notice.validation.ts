import { z } from 'zod';

export const createAdmissionNoticeZodSchema = z.object({
  body: z.object({
    title: z
      .string({
        required_error: 'Title is required',
      })
      .min(3, 'Title must be at least 3 characters long'),
    description: z.string().optional(),
  }),
});

export const updateAdmissionNoticeZodSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
  }),
});

export const AdmissionNoticeValidation = {
  createAdmissionNoticeZodSchema,
  updateAdmissionNoticeZodSchema,
};
