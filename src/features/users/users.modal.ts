import { z } from 'zod'

export const userSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  password: z.string().nullable(),
  phone: z.string().nullable(),
  googleId: z.string().nullable(),
  role: z.string(),
  createdAt: z.string().nullable(),
  updatedAt: z.string().nullable(),
})

export type User = z.infer<typeof userSchema>