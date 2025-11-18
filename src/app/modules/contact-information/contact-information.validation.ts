import { z } from 'zod';

const createContactInfoSchema = z.object({
  body: z.object({
    location: z.string({ required_error: "Location is required" }),
    phoneNumbers: z.array(z.string()).min(1, "At least 1 phone number is required"),
    emails: z.array(z.string().email("Invalid email format")).min(1, "At least 1 valid email is required"),
    officeTime: z.string({ required_error: "Office time is required" }),
    activeStatus: z.boolean().optional(),
  })
});

const updateContactInfoSchema = z.object({
  body: z.object({
    location: z.string().optional(),
    phoneNumbers: z.array(z.string()).optional(),
    emails: z.array(z.string().email("Invalid email format")).optional(),
    officeTime: z.string().optional(),
    activeStatus: z.boolean().optional(),
  })
});

export const contactValidation = {
  createContactInfoSchema,
  updateContactInfoSchema,
};
