import { z } from 'zod';


export const createMediaSectionZodSchema = z.object({
  body: z.object({
    sectionType: z.enum(['HERO', 'LEAFLET', 'SICK_ROOM', 'LIBRARY_ROOM'], {
      required_error: 'Section type is required',
      invalid_type_error: 'Invalid section type value',
    }),
  }),
});


export const groupValidation = {
   createLeafletZodSchema: createMediaSectionZodSchema
};
