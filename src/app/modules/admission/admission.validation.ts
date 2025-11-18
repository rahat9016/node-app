import { z } from 'zod';
import { AdmissionCategory } from './admission.interface';

export const admissionRequirementFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Class name is required' }),
    admissionCategory: z.enum([
      AdmissionCategory.ACADEMIC,
      AdmissionCategory.DOCUMENTS,
      AdmissionCategory.TESTS,
    ]),
    points: z.array(z.string()).min(1, 'At least 1 point is required'),
    activeStatus: z.boolean().optional(),
  }),
});

export const groupValidation = {
  admissionRequirementFormSchema,
};
