import { Context } from 'hono'
import { getDb } from '../../core/db/db'
import { createSongsRepository } from './songs.repository'
import { createSongsService } from './songs.service'
import { apiResponse } from '../../shared/middleware/api-response'
import { validateParams, validateQuery } from '../../shared/middleware/validate-request'
import { SongQuerySchema } from './songs.model'
import { ValidationError, NotFoundError } from '../../shared/middleware/error-handler'
import type { AppEnv } from '../../shared/types'
import { IdParamsSchema } from '../../shared/models'

export const songsController = {
    async getAll(c: Context<AppEnv>) {
        const urlParams = new URL(c.req.url).searchParams
        const validation = validateQuery(urlParams, SongQuerySchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }


        const db = getDb(c.env)
        const songsRepo = createSongsRepository(db)
        const songsService = createSongsService(songsRepo)

        const result = await songsService.getSongs(validation.data)

        return apiResponse(c, result, 'Músicas recuperadas com sucesso')
    },

    async getOne(c: Context<AppEnv>) {
        const urlParams = c.req.param()
        const validation = validateParams(urlParams, IdParamsSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const db = getDb(c.env)
        const songsRepo = createSongsRepository(db)
        const songsService = createSongsService(songsRepo)

        const result = await songsService.getSongsById(validation.data.id)

        if (!result) {
            throw new NotFoundError('Música não encontrada')
        }

        return apiResponse(c, result, 'Música recuperada com sucesso')
    }
}
