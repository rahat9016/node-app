import { z } from 'zod';

const noticeFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Notice name is required' }),
    noticeType: z.string({ required_error: 'Notice type is required' })
  }),
})

export const groupValidation = {
   noticeFormSchema
};
