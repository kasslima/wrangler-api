import { Context } from 'hono'
import { getDb } from '../../core/db/db'
import { createProgressRepository } from './progress/progress.repository'
import { apiResponse } from '../../shared/middleware/api-response'
import { validateBody } from '../../shared/middleware/validate-request'
import { CreateProgressSchema } from './progress/progress.model'
import { ValidationError, NotFoundError } from '../../shared/middleware/error-handler'
import type { AppEnv } from '../../shared/types'
import { createProgressService } from './users.service'

export const progressController = {
    async getProgress(c: Context<AppEnv>) {
        const user = c.get('user')

        const db = getDb(c.env)

        const progressRepo = createProgressRepository(db)
        const progressService = createProgressService(progressRepo)

        const result = await progressService.getProgress(user.sub)

        return apiResponse(c, result, 'Progresso recuperado com sucesso')
    },

    async saveProgress(c: Context<AppEnv>) {
        const user = c.get('user')
        const body = await c.req.json()

        const validation = validateBody(body, CreateProgressSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const db = getDb(c.env)
        const progressRepo = createProgressRepository(db)
        const progressService = createProgressService(progressRepo)

        const result = await progressService.saveProgress(user.sub, validation.data)

        if (!result) {
            throw new NotFoundError('Música não encontrada')
        }

        return apiResponse(c, result, 'Progresso salvo com sucesso')
    }
}