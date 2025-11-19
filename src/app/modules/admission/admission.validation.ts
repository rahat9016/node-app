import { z } from 'zod';
import { AdmissionCategory } from './admission.interface';

export const admissionRequirementFormSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Class name is required' }),

    admissionProcess: z
      .array(
        z.object({
          admissionCategory: z.enum(
            [
              AdmissionCategory.ACADEMIC,
              AdmissionCategory.DOCUMENTS,
              AdmissionCategory.TESTS,
            ],
            { required_error: 'Admission category is required' }
          ),
          points: z
            .array(z.string())
            .min(1, 'At least 1 point is required'),
        })
      )
      .min(1, 'At least one admission process is required')
      .refine(
        (processes) => {
          const categories = processes.map((p) => p.admissionCategory);
          return new Set(categories).size === categories.length;
        },
        {
          message: 'Duplicate admission category is not allowed.',
        }
      ),

    activeStatus: z.boolean().optional(),
  }),
});

export const admissionRequirementUpdateSchema = z.object({
  body: z.object({
    name: z.string().optional(),

    admissionProcess: z
      .array(
        z.object({
          admissionCategory: z.enum([
            AdmissionCategory.ACADEMIC,
            AdmissionCategory.DOCUMENTS,
            AdmissionCategory.TESTS,
          ]),
          points: z.array(z.string()).min(1).optional(),
        })
      )
      .optional()
      .refine(
        (arr) => {
          if (!arr) return true;
          const cats = arr.map((x) => x.admissionCategory);
          return new Set(cats).size === cats.length;
        },
        { message: "Duplicate admissionCategory is not allowed" }
      ),

    activeStatus: z.boolean().optional(),
  }),
});

export const groupValidation = {
  admissionRequirementFormSchema,
  admissionRequirementUpdateSchema
};
