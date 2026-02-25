import { sql } from 'drizzle-orm'
import type { getDb } from '../../core/db/db'

type Db = ReturnType<typeof getDb>

export interface HealthService {
    check: () => Promise<{
        status: string
        database: { status: string; latency?: string }
        uptime: number
        memory: { rss: string; heapUsed: string }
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

            const memory = process.memoryUsage()
            const formatMB = (bytes: number) => `${Math.round(bytes / 1024 / 1024 * 100) / 100}MB`

            return {
                status: dbStatus === 'ok' ? 'ok' : 'degraded',
                database: {
                    status: dbStatus,
                    latency
                },
                uptime: process.uptime(),
                memory: {
                    rss: formatMB(memory.rss),
                    heapUsed: formatMB(memory.heapUsed)
                },
                timestamp: new Date().toISOString()
            }
        }
    }
}
