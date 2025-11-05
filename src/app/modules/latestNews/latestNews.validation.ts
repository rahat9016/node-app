import { z } from 'zod';

const createLatestNewsZodSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: 'Latest news is required',
      })
      .min(1, 'Latest news cannot be empty'),
  }),
});
export const latestNewsValidation = {
  createLatestNewsZodSchema,
};
