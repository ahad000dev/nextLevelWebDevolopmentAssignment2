import { z } from 'zod';

export const createEventSchema = z.object({
  title: z.string().trim().min(1, 'title is required'),
  description: z.string().trim().min(1, 'description is required'),
  category: z.string().trim().min(1, 'category is required'),
  date: z.string().datetime({ message: 'invalid ISO date string' }),
  location: z.string().trim().min(1, 'location is required'),
  total_seats: z.number().int('total seats must be an integer').positive('Total seats must be greater than 0'),
  price: z.number().nonnegative('price must be 0 or greater'),
});

export const updateEventSchema = z
  .object({
    title: z.string().trim().min(1, 'title cannot be empty').optional(),
    description: z.string().trim().min(1, 'description cannot be empty').optional(),
    category: z.string().trim().min(1, 'category cannot be empty').optional(),
    date: z.string().datetime({ message: 'invalid ISO date string' }).optional(),
    location: z.string().trim().min(1, 'location cannot be empty').optional(),
    total_seats: z
      .number()
      .int('total seats must be an integer')
      .positive('total seats must be greater than 0')
      .optional(),
    price: z.number().nonnegative('price must be 0 or greater').optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'at least one field must be provided for update',
  });

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;
