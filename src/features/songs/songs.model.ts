import { z } from '@hono/zod-openapi'
import { CursorQuerySchema } from '../../shared/models'


export const SongSchema = z.object({
  id: z.string().openapi({ example: 'song_stairway' }),
  songId: z.string().openapi({ example: 'song_rock' }),
  title: z.string().openapi({ example: 'Stairway to Heaven' }),
  artist: z.string().openapi({ example: 'Led Zeppelin' }),
  difficulty: z.enum(['easy', 'medium', 'hard']).openapi({
    example: 'hard'
  }),
  bpm: z.number().int().openapi({ example: 72 }),
  durationMs: z.number().int().openapi({ example: 482000 }),
  status: z.enum(['pending', 'published', 'rejected']).openapi({
    example: 'published'
  }),
  sourceType: z.enum(['admin', 'user_request']).openapi({
    example: 'admin'
  }),
  requestedBy: z.string().nullable().openapi({
    example: 'user_123'
  }),
  youtubeUrl: z.string().url().nullable().openapi({
    example: 'https://youtube.com/watch?v=abc123'
  }),
  orderInTrack: z.number().int().openapi({
    example: 1
  }),
  unlockThreshold: z.number().int().min(0).max(100).openapi({
    example: 70
  }),
  createdAt: z.string().openapi({
    example: '2026-02-28T12:00:00Z'
  }),
  updatedAt: z.string().openapi({
    example: '2026-02-28T12:00:00Z'
  })
})

export type Song = z.infer<typeof SongSchema>



export const SongQuerySchema = CursorQuerySchema.extend({
  genre: z.string().optional().openapi({
    description: 'Filtrar músicas por gênero',
    example: 'genre_rock'
  }),

  difficulty: z.enum(['easy', 'medium', 'hard']).optional().openapi({
    description: 'Filtrar por dificuldade',
    example: 'medium'
  }),
})


export type SongQuery = z.infer<typeof SongQuerySchema>



export const SongResponseSchema = z.object({
    id: z.string(),
    title: z.string(),
    artist: z.string(),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    bpm: z.number(),
    durationMs: z.number(),
    orderInTrack: z.number(),
    unlockThreshold: z.number(),
    youtubeUrl: z.string().nullable(),
    genre: z.object({
        id: z.string(),
        name: z.string(),
        slug: z.string(),
    })
})

export type SongResponse = z.infer<typeof SongResponseSchema>



export const SongsPaginatedResponseSchema = z.object({
    data: z.array(SongResponseSchema),
    nextCursor: z.string().nullable().openapi({
        description: 'ID do último item desta página, a ser usado como cursor na próxima requisição. Null se for a última página.',
    }),
    hasMore: z.boolean()
})

export type SongsPaginatedResponse = z.infer<typeof SongsPaginatedResponseSchema>

