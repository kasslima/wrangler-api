import type { GenresRepository } from './genres.repository'
import type { GenresPaginatedResponse } from './genres.model'

export interface GenresService {
    getGenres: (limit: number, cursor?: string) => Promise<GenresPaginatedResponse>
}

export function createGenresService(genresRepository: GenresRepository): GenresService {
    return {
        async getGenres(limit: number, cursor?: string) {
            // Fetch limit + 1 to determine if there are more items
            const fetchLimit = limit + 1
            const items = await genresRepository.findMany(fetchLimit, cursor)

            const hasMore = items.length > limit
            const data = hasMore ? items.slice(0, limit) : items

            const nextCursor = data.length > 0 ? data[data.length - 1].id : null

            return {
                data,
                nextCursor: hasMore ? nextCursor : null,
                hasMore
            }
        }
    }
}
