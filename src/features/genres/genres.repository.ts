import { eq, gt } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { genres } from '../../core/db/schema'
import type { Genre } from './genres.model'

export interface GenresRepository {
    findMany: (limit: number, cursor?: string) => Promise<Genre[]>
}

export function createGenresRepository(db: ReturnType<typeof drizzle>): GenresRepository {
    return {
        async findMany(limit: number, cursor?: string) {
            let query = db.select().from(genres).where(eq(genres.active, 1)).limit(limit)

            if (cursor) {
                query = db.select().from(genres).where(gt(genres.id, cursor)).limit(limit)
            }

            // We need to order by ID to ensure cursor pagination works predictably
            // Hono Drizzle typings might require casting or direct method calls, we will order by id to fetch.
            const result = await (cursor
                ? db.select().from(genres).where(gt(genres.id, cursor)).orderBy(genres.id).limit(limit)
                : db.select().from(genres).where(eq(genres.active, 1)).orderBy(genres.id).limit(limit))

            return result as unknown as Genre[]
        }
    }
}
