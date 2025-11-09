import { z } from 'zod';

const facultyFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Faculty name is required' }),
    description: z.string().optional(),
  }),
})

export const groupValidation = {
  facultyFormSchema
};
