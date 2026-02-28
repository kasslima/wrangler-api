import { eq, gt, and} from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { genres } from '../../core/db/schema'
import type { Genre } from './genres.model'

export interface GenresRepository {
    findMany: (limit: number, cursor?: string) => Promise<Genre[]>
}

export function createGenresRepository(db: ReturnType<typeof drizzle>): GenresRepository {
    return {
        async findMany(limit: number, cursor?: string) {

            const result = await db
                .select()
                .from(genres)
                .where(
                    cursor
                        ? and(
                            eq(genres.active, 1),
                            gt(genres.id, cursor) // aqui string mesmo
                        )
                        : eq(genres.active, 1)
                )
                .orderBy(genres.id)
                .limit(limit)

            return result as Genre[]
        }
    }
}