import { z } from 'zod';

const departmentFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Department name is required' }),
    description: z.string().optional(),
  }),
})

export const groupValidation = {
  departmentFormSchema
};
