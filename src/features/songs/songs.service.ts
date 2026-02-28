import type { SongsRepository } from './songs.repository'
import type { SongQuery, SongsPaginatedResponse } from './songs.model'

export interface SongsService {
    getSongs: (query: SongQuery) => Promise<SongsPaginatedResponse>
}

export function createSongsService(songsRepository: SongsRepository): SongsService {
    return {
        async getSongs(query: SongQuery) {
            const items = await songsRepository.findMany(query)

            const hasMore = items.length > query.limit
            const data = hasMore ? items.slice(0, query.limit) : items

            const nextCursor = data.length > 0 ? data[data.length - 1].id : null

            return {
                data,
                nextCursor: hasMore ? nextCursor : null,
                hasMore
            }
        }
    }
}
