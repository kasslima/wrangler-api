import { Context } from 'hono'
import { getDb } from '../../core/db/db'
import { createHealthService } from './health.service'
import { apiResponse } from '../../shared/middleware/api-response'
import type { AppEnv } from '../../shared/types'

export const healthController = {
    async getHealth(c: Context<AppEnv>) {
        const db = getDb(c.env)
        const healthService = createHealthService(db)

        const health = await healthService.check()

        const result = {
            ...health,
            environment: process.env.NODE_ENV || 'development'
        }

        return apiResponse(c, result, 'Health check realizado com sucesso')
    }
}
