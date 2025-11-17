import { z } from 'zod';

export const createNewsNoticeZodSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    activeStatus: z.boolean().optional(),
  }),
});

export const updateNewsNoticeZodSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    activeStatus: z.boolean().optional(),
    newsTags: z
      .union([z.string(), z.array(z.string())])
      .optional()
      .refine((tags) => {
        if (!tags) return true;
        if (typeof tags === "string") return tags.length > 0;
        return tags.length > 0;
      }, "Tags cannot be empty"),
  }),
});
export const NewsNoticeValidation = {
  createNewsNoticeZodSchema,
  updateNewsNoticeZodSchema,
};
