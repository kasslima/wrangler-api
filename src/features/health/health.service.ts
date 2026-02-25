import { sql } from 'drizzle-orm'
import type { getDb } from '../../core/db/db'

type Db = ReturnType<typeof getDb>

export interface HealthService {
    check: () => Promise<{
        status: string
        database: { status: string; latency?: string }
        timestamp: string
    }>
}

export function createHealthService(db: Db): HealthService {
    return {
        async check() {
            const start = Date.now()
            let dbStatus = 'ok'
            let latency: string | undefined

            try {
                await db.run(sql`SELECT 1`)
                latency = `${Date.now() - start}ms`
            } catch (error) {
                console.error('Database health check failed:', error)
                dbStatus = 'error'
            }

            return {
                status: dbStatus === 'ok' ? 'ok' : 'degraded',
                database: {
                    status: dbStatus,
                    latency
                },
                timestamp: new Date().toISOString()
            }
        }
    }
}
