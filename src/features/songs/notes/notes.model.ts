import { z } from '@hono/zod-openapi'


export const SongNoteSchema = z.object({
  id: z.string().openapi({
    example: 'note_001'
  }),
  songId: z.string().openapi({
    example: 'song_stairway'
  }),
  timeMs: z.number().int().openapi({
    example: 15000 // aparece aos 15 segundos
  }),
  durationMs: z.number().int().openapi({
    example: 2000 // nota dura 2 segundos
  }),
  type: z.enum(['note', 'chord', 'tab']).openapi({
    example: 'note'
  }),
  value: z.string().openapi({
    example: 'E4' // ou JSON serializado se for chord/tab
  }),
  finger: z.string().nullable().openapi({
    example: '1'
  }),
  createdAt: z.string().openapi({
    example: '2026-02-28T12:00:00Z'
  })
})

export type SongNote = z.infer<typeof SongNoteSchema>

export const SongNoteResponseSchema = z.object({
    id: z.string(),
    timeMs: z.number(),
    durationMs: z.number(),
    type: z.enum(['note', 'chord', 'tab']),
    value: z.string(),
    finger: z.string().nullable(),
})

export type SongNoteResponse = z.infer<typeof SongNoteResponseSchema>

export const SongNotesPaginatedResponseSchema = z.object({
    data: z.array(SongNoteResponseSchema),
    nextCursor: z.string().nullable().openapi({
        description: 'ID do último item desta página, a ser usado como cursor na próxima requisição. Null se for a última página.',
    }),
    hasMore: z.boolean()
})

export type SongNotesPaginatedResponse = z.infer<typeof SongNotesPaginatedResponseSchema>

