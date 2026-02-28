import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { HealthResponseSchema } from './health.model'
import { healthController } from './health.controller'
import { ApiResponseSchema } from '../../shared/models'
import type { AppEnv } from '../../shared/types'
import { createApp } from '../../shared/middleware/validate-request'

const healthRoutes = createApp<AppEnv>()

const healthRoute = createRoute({
  method: 'get',
  path: '/',
  summary: 'API Health Check',
  description: 'Verifica o status da API e suas conexões (D1, etc)',
  responses: {
    200: {
      description: 'API está operante',
      content: {
        'application/json': {
          schema: ApiResponseSchema(HealthResponseSchema)
        }
      }
    },
    500: {
      description: 'API com problemas',
      content: {
        'application/json': {
          schema: ApiResponseSchema(HealthResponseSchema)
        }
      }
    }
  }
})

healthRoutes.openapi(healthRoute, (c) => healthController.getHealth(c))

export default healthRoutes