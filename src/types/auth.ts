import { z } from 'zod';

export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
});

export type User = z.infer<typeof userSchema>;

export const authSessionSchema = z.object({
  token: z.string(),
  user: userSchema,
});

export type AuthSession = z.infer<typeof authSessionSchema>;

export const loginCredentialsSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginCredentials = z.infer<typeof loginCredentialsSchema>;
