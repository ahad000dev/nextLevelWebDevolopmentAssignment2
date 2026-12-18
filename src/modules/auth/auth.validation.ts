import { z } from 'zod';

export const signupSchema = z.object({
  name:z.string().trim().min(1, 'name is require'),
  email:z.string().trim().email('invalid email address'),
  password:z.string().min(6, 'password must be at least 6 character'),
  role:z.enum(['attendee', 'organizer']).optional().default('attendee'),


})

export const loginSchema=z.object({
  email:z.string().trim().email('invalid email address'),
  password:z.string().min(1, 'password is require'),

})




export type SignupInput=z.infer<typeof signupSchema>;
export type LoginInput=z.infer<typeof loginSchema>;
