import { eq, and } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { uuidv7 } from 'uuidv7'
import { userProgress } from '../../../core/db/schema'
import type { UserProgressResponse, CreateProgress } from './progress.model'

export interface ProgressRepository {
    findByUserId: (userId: string) => Promise<UserProgressResponse[]>
    upsert: (userId: string, data: CreateProgress) => Promise<UserProgressResponse>
}

export function createProgressRepository(db: ReturnType<typeof drizzle>): ProgressRepository {
    return {
        async findByUserId(userId: string) {
            const result = await db
                .select({
                    id: userProgress.id,
                    songId: userProgress.songId,
                    unlocked: userProgress.unlocked,
                    bestScore: userProgress.bestScore,
                    bestAccuracy: userProgress.bestAccuracy,
                    totalSessions: userProgress.totalSessions,
                    lastPlayedAt: userProgress.lastPlayedAt,
                })
                .from(userProgress)
                .where(eq(userProgress.userId, userId))

            return result
        },

        async upsert(userId: string, data: CreateProgress) {
            const existing = await db
                .select()
                .from(userProgress)
                .where(
                    and(
                        eq(userProgress.userId, userId),
                        eq(userProgress.songId, data.songId)
                    )
                )
                .limit(1)

            const now = new Date().toISOString()

            if (existing[0]) {
                const current = existing[0]

                await db
                    .update(userProgress)
                    .set({
                        bestScore: Math.max(current.bestScore ?? 0, data.score),
                        bestAccuracy: Math.max(current.bestAccuracy ?? 0, data.accuracy),
                        totalSessions: (current.totalSessions ?? 0) + 1,
                        lastPlayedAt: now,
                        updatedAt: now,
                    })
                    .where(eq(userProgress.id, current.id))

                return {
                    id: current.id,
                    songId: current.songId,
                    unlocked: current.unlocked,
                    bestScore: Math.max(current.bestScore ?? 0, data.score),
                    bestAccuracy: Math.max(current.bestAccuracy ?? 0, data.accuracy),
                    totalSessions: (current.totalSessions ?? 0) + 1,
                    lastPlayedAt: now,
                }
            }

            const id = uuidv7()

            await db.insert(userProgress).values({
                id,
                userId,
                songId: data.songId,
                unlocked: 0,
                bestScore: data.score,
                bestAccuracy: data.accuracy,
                totalSessions: 1,
                lastPlayedAt: now,
                createdAt: now,
                updatedAt: now,
            })

            return {
                id,
                songId: data.songId,
                unlocked: 0,
                bestScore: data.score,
                bestAccuracy: data.accuracy,
                totalSessions: 1,
                lastPlayedAt: now,
            }
        }
    }
}