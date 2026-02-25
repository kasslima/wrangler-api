import { z } from '@hono/zod-openapi'

export const HealthResponseSchema = z.object({
    status: z.string(),
    database: z.object({
        status: z.string(),
        latency: z.string().optional()
    }),
    uptime: z.number(),
    memory: z.object({
        rss: z.string(),
        heapUsed: z.string()
    }),
    timestamp: z.string(),
    environment: z.string()
})

export type HealthResponse = z.infer<typeof HealthResponseSchema>
