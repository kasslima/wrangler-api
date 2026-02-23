import { createRoute } from '@hono/zod-openapi'
import { OpenAPIHono } from '@hono/zod-openapi'
import { z } from 'zod'

const healthRoutes = new OpenAPIHono()

const route = createRoute({
  method: 'get',
  path: '/',
  responses: {
    200: {
      description: 'API status',
      content: {
        'application/json': {
          schema: z.object({
            status: z.string()
          })
        }
      }
    }
  }
})

healthRoutes.openapi(route, (c) => {
  return c.json({ status: 'ok' })
})

export default healthRoutes