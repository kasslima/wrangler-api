import { z } from 'zod'

export const createUserSchema = z.object({
  firstName: z.string().min(2, 'Nome muito curto'),
  lastName:  z.string().min(2, 'Sobrenome muito curto'),
  email:     z.string().email('Email inválido'),
  password:  z.string().min(8, 'Senha deve ter no mínimo 8 caracteres').optional(),
  phone:     z.string().min(10, 'Celular inválido').optional(),
  googleId:  z.string().optional(),
  role:      z.enum(['student', 'teacher', 'admin']).default('student'),
})

export const updateUserSchema = createUserSchema.partial().omit({ googleId: true })

export type CreateUserDTO = z.infer<typeof createUserSchema>
export type UpdateUserDTO = z.infer<typeof updateUserSchema>