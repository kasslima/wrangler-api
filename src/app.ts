import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import healthRoutes from './features/health/health.routes'
import authRoutes from './features/auth/auth.routes'

export const app = new OpenAPIHono()

app.doc('/docs.json', {
  openapi: '3.0.0',
  info: {
    title: 'Music API',
    version: '1.0.0'
  }
})

app.route('/health', healthRoutes)

app.route('/auth', authRoutes)

app.get('/docs', Scalar({
  url: '/docs.json'
}))