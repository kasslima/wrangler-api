import { z } from '@hono/zod-openapi'

export const GenreSchema = z.object({
    id: z.string().openapi({ example: 'rock' }),
    name: z.string().openapi({ example: 'Rock' }),
    slug: z.string().openapi({ example: 'rock' }),
    description: z.string().nullable().openapi({ example: 'Estilo musical focado em guitarras distorcidas' }),
    active: z.number().openapi({ example: 1 }),
    createdAt: z.string().openapi({ example: '2023-10-01T12:00:00Z' })
})

export type Genre = z.infer<typeof GenreSchema>

export const GenresPaginatedResponseSchema = z.object({
    data: z.array(GenreSchema),
    nextCursor: z.string().nullable().openapi({
        description: 'ID do último item desta página, a ser usado como cursor na próxima requisição. Null se for a última página.',
    }),
    hasMore: z.boolean()
})

export type GenresPaginatedResponse = z.infer<typeof GenresPaginatedResponseSchema>
