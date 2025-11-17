import { z } from 'zod';

const galleryCategoryFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Category name is required' }),
    description: z.string().optional(),
  }),
})

export const groupValidation = {
  galleryCategoryFormSchema
};
