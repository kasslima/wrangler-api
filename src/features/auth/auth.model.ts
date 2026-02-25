import { z } from '@hono/zod-openapi'

export const AuthSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
})

export type AuthInput = z.infer<typeof AuthSchema>

export const RefreshTokenSchema = z.object({
    refreshToken: z.string()
})

export type RefreshTokenInput = z.infer<typeof RefreshTokenSchema>

export const TokenResponseSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string()
})

export type TokenResponse = z.infer<typeof TokenResponseSchema>

export const ApiResponseSchema = <T extends z.ZodTypeAny>(schema: T) => z.object({
    result: schema,
    message: z.string()
})

export const ErrorSchema = z.object({
    message: z.string(),
    errors: z.record(z.string(), z.array(z.string())).optional()
})
