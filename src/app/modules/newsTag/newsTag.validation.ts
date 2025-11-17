import { z } from 'zod';
export const createNewsTagSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Tag name is required'),
  }),
});

export const updateNewsTagSchema = z.object({
  body: z.object({
    name: z.string().optional(),
  }),
});

export const NewsTagSchemaValidation = {
  createNewsTagSchema,
  updateNewsTagSchema,
};
