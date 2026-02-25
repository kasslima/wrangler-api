import { z } from '@hono/zod-openapi'

export const ApiResponseSchema = <T extends z.ZodTypeAny>(schema: T) => z.object({
    result: schema,
    message: z.string()
})

export const ErrorSchema = z.object({
    message: z.string(),
    errors: z.record(z.string(), z.array(z.string())).optional()
})
