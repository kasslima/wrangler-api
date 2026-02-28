import { z } from '@hono/zod-openapi'

export const SongTheorySchema = z.object({
  id: z.string().openapi({
    example: 'theory_001'
  }),
  songId: z.string().openapi({
    example: 'song_stairway'
  }),
  order: z.number().int().openapi({
    example: 1
  }),
  title: z.string().openapi({
    example: 'Introdução ao Campo Harmônico'
  }),
  body: z.string().openapi({
    example: 'Nesta música utilizamos o campo harmônico de Lá menor...'
  }),
  contentType: z.enum(['text', 'image', 'video']).openapi({
    example: 'text'
  }),
  mediaUrl: z.string().url().nullable().openapi({
    example: 'https://youtube.com/watch?v=abc123'
  }),
  createdAt: z.string().openapi({
    example: '2026-02-28T12:00:00Z'
  })
})

export type SongTheory = z.infer<typeof SongTheorySchema>



export const SongTheoryResponseSchema = z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    body: z.string(),
    contentType: z.enum(['text', 'image', 'diagram']),
    mediaUrl: z.string().nullable(),
})

export type SongTheoryResponse = z.infer<typeof SongTheoryResponseSchema>


