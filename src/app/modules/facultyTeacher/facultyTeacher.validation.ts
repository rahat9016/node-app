import { z } from 'zod';

const createBlogZodSchema = z.object({
  body: z.object({
    title: z
      .string({
        required_error: 'Title is required',
      })
      .min(5),
    image: z.string({
      required_error: 'Image is required',
    }),
    description: z
      .string({
        required_error: 'Description is required',
      })
      .min(5),
  }),
});

const updateBlogZodSchema = z.object({
  body: z.object({
    title: z.string().min(5).optional(),
    image: z.string().optional(),
    description: z.string().min(5).optional(),
  }),
});

export const BlogValidation = {
  createBlogZodSchema,
  updateBlogZodSchema,
};
