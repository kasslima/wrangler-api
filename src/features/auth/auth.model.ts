import { z } from '@hono/zod-openapi'

export const AuthSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

export type AuthInput = z.infer<typeof AuthSchema>

// Password regex: at least one uppercase, one lowercase, one number, and one special character. Minimum 8 characters.
const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

export const RegisterSchema = z.object({
    firstName: z.string().min(1, 'Primeiro nome é obrigatório'),
    lastName: z.string().min(1, 'Último nome é obrigatório'),
    email: z.string().email('E-mail inválido'),
    password: z.string().regex(strongPasswordRegex, 'A senha deve ter pelo menos 8 caracteres, uma letra maiúscula, uma minúscula, um número e um caractere especial'),
    phone: z.string().optional(),
    role: z.enum(['student', 'admin', 'teacher']).default('student')
})

export type RegisterInput = z.infer<typeof RegisterSchema>

export const GoogleAuthSchema = z.object({
    firstName: z.string().min(1, 'Primeiro nome é obrigatório'),
    lastName: z.string().min(1, 'Último nome é obrigatório'),
    email: z.string().email('E-mail inválido'),
    googleId: z.string().min(1, 'Google ID é obrigatório')
})

export type GoogleAuthInput = z.infer<typeof GoogleAuthSchema>

export const RefreshTokenSchema = z.object({
    refreshToken: z.string()
})

export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>

export const TokenResponseSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string()
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>
