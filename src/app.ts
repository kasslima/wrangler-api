import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import healthRoutes from './features/health/health.routes'

export const app = new OpenAPIHono()

app.doc('/doc', {
  openapi: '3.0.0',
  info: {
    title: 'Music API',
    version: '1.0.0'
  }
})

app.route('/health', healthRoutes)

app.get('/docs', Scalar({
  url: '/doc'
}))