import { eq, gt, and } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { genres, songs } from '../../core/db/schema'
import type { SongResponse } from './songs.model'
import type { SongQuery } from './songs.model'

export interface SongsRepository {
    findMany: (query: SongQuery) => Promise<SongResponse[]>
    findById: (id: string) => Promise<SongResponse | null>
}

export function createSongsRepository(db: ReturnType<typeof drizzle>): SongsRepository {
    return {
        async findMany(query: SongQuery) {
            const conditions = [eq(songs.status, 'published')]

            if (query.genre) {
                conditions.push(eq(genres.slug, query.genre))
            }

            if (query.difficulty) {
                conditions.push(eq(songs.difficulty, query.difficulty))
            }

            if (query.cursor) {
                conditions.push(gt(songs.id, query.cursor))
            }

            const result = await db
                .select({
                    id: songs.id,
                    title: songs.title,
                    artist: songs.artist,
                    difficulty: songs.difficulty,
                    bpm: songs.bpm,
                    durationMs: songs.durationMs,
                    orderInTrack: songs.orderInTrack,
                    unlockThreshold: songs.unlockThreshold,
                    youtubeUrl: songs.youtubeUrl,
                    genre: {
                        id: genres.id,
                        name: genres.name,
                        slug: genres.slug,
                    }
                })
                .from(songs)
                .innerJoin(genres, eq(songs.genreId, genres.id))
                .where(and(...conditions))
                .orderBy(songs.orderInTrack, songs.id)
                .limit(query.limit + 1) // +1 pra saber se tem próxima página

            return result
        },

        async findById(id: string) {
            const result = await db
                .select({
                    id: songs.id,
                    title: songs.title,
                    artist: songs.artist,
                    difficulty: songs.difficulty,
                    bpm: songs.bpm,
                    durationMs: songs.durationMs,
                    orderInTrack: songs.orderInTrack,
                    unlockThreshold: songs.unlockThreshold,
                    youtubeUrl: songs.youtubeUrl,
                    genre: {
                        id: genres.id,
                        name: genres.name,
                        slug: genres.slug,
                    }
                })
                .from(songs)
                .innerJoin(genres, eq(songs.genreId, genres.id))
                .where(eq(songs.id, id))
                .limit(1)

            return result[0] ?? null
        }
    }
}