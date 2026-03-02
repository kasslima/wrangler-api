import { z } from 'zod'
import { userSchema } from '../users.model'

export const UserProgressSchema = z.object({
  id: z.string().openapi({
    example: 'progress_001'
  }),
  userId: z.string().openapi({
    example: 'user_123'
  }),
  songId: z.string().openapi({
    example: 'song_stairway'
  }),
  unlocked: z.number().int().min(0).max(1).openapi({
    example: 1
  }),
  bestScore: z.number().int().min(0).openapi({
    example: 98500
  }),
  bestAccuracy: z.number().min(0).max(100).openapi({
    example: 96.5
  }),
  totalSessions: z.number().int().min(0).openapi({
    example: 12
  }),
  lastPlayedAt: z.string().nullable().openapi({
    example: '2026-02-28T12:00:00Z'
  }),
  createdAt: z.string().openapi({
    example: '2026-02-20T10:00:00Z'
  }),
  updatedAt: z.string().openapi({
    example: '2026-02-28T18:30:00Z'
  })
})


export type UserProgress = z.infer<typeof UserProgressSchema>



export const UserProgressResponseSchema = z.object({
    id: z.string(),
    songId: z.string(),
    unlocked: z.number(),        
    bestScore: z.number(),       
    bestAccuracy: z.number(),    
    totalSessions: z.number(),   
    lastPlayedAt: z.string().nullable(), 
})

export type UserProgressResponse = z.infer<typeof UserProgressResponseSchema>


export const CreateProgressSchema = z.object({
    songId: z.string(),
    score: z.number(),
    accuracy: z.number().min(0).max(1),
})

export type CreateProgress = z.infer<typeof CreateProgressSchema>