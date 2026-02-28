import { Context } from 'hono'
import { getDb } from '../../core/db/db'
import { createGenresRepository } from './genres.repository'
import { createGenresService } from './genres.service'
import { apiResponse } from '../../shared/middleware/api-response'
import { validateQuery } from '../../shared/middleware/validate-request'
import { CursorQuerySchema } from '../../shared/models'
import { ValidationError } from '../../shared/middleware/error-handler'
import type { AppEnv } from '../../shared/types'

export const genresController = {
    async getAll(c: Context<AppEnv>) {
        // Obter os parâmetros da query string e validar usando a função manual
        const urlParams = new URL(c.req.url).searchParams
        const validation = validateQuery(urlParams, CursorQuerySchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const { limit, cursor } = validation.data

        const db = getDb(c.env)
        const genresRepo = createGenresRepository(db)
        const genresService = createGenresService(genresRepo)

        const result = await genresService.getGenres(limit ?? 10, cursor)

        return apiResponse(c, result, 'Gêneros recuperados com sucesso')
    }
}
