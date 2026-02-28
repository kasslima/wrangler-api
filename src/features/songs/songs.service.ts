import type { SongsRepository } from './songs.repository'
import type { SongQuery, SongResponse, SongsPaginatedResponse } from './songs.model'

export interface SongsService {
    getSongs: (query: SongQuery) => Promise<SongsPaginatedResponse>
    getSongsById: (id: string) => Promise<SongResponse | null>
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
        },

        async getSongsById(id: string) {
            const item = await songsRepository.findById(id)

            return item
        }
    }
}
