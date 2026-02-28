import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { songTheory } from '../../../core/db/schema'
import type { SongTheoryResponse } from './theory.model'

export interface TheoryRepository {
    findBySongId: (songId: string) => Promise<SongTheoryResponse[]>
}

export function createTheoryRepository(db: ReturnType<typeof drizzle>): TheoryRepository {
    return {
        async findBySongId(songId: string) {
            const result = await db
                .select({
                    id: songTheory.id,
                    order: songTheory.order,
                    title: songTheory.title,
                    body: songTheory.body,
                    contentType: songTheory.contentType,
                    mediaUrl: songTheory.mediaUrl,
                })
                .from(songTheory)
                .where(eq(songTheory.songId, songId))
                .orderBy(songTheory.order)

            return result
        }
    }
}