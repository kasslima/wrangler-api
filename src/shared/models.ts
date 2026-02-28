import { z } from '@hono/zod-openapi'

export const ApiResponseSchema = <T extends z.ZodTypeAny>(schema: T) => z.object({
    result: schema,
    message: z.string()
})

export const ErrorSchema = z.object({
    message: z.string(),
    errors: z.record(z.string(), z.array(z.string())).optional()
})

export const CursorQuerySchema = z.object({
    cursor: z.string().optional().openapi({
        description: 'ID do último item da página anterior. Deixe vazio para a primeira página.',
    }),
    limit: z.coerce.number().min(1).max(100).default(10).openapi({
        description: 'Número máximo de itens a retornar',
        default: 10
    })
})

export const IdParamsSchema = z.object({
    id: z.string().openapi({
        description: 'ID do item',
    })
})


