import { z } from 'zod';
export const createGalleryZodSchema = z.object({
  body: z.object({
    title: z
      .string({
        required_error: 'Title is required',
      })
      .min(3, 'Title must be at least 3 characters long'),
    description: z.string().optional(),

    category: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .refine(category => {
        if (!category) return true;
        if (typeof category === 'string') return category.length > 0;
        return category.length > 0;
      }, 'Category cannot be empty'),
  }),
});

export const updateGalleryZodSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    category: z.union([z.string(), z.array(z.string())]),
    image: z.string().optional(),
  }),
});

export const GalleryValidation = {
  createGalleryZodSchema,
  updateGalleryZodSchema,
};
