import { OpenAPIHono } from '@hono/zod-openapi'
import { Scalar } from '@scalar/hono-api-reference'
import healthRoutes from './features/health/health.routes'
import authRoutes from './features/auth/auth.routes'
import { globalErrorHandler } from './shared/middleware/api-response'

export const app = new OpenAPIHono()

app.onError(globalErrorHandler)

app.doc('/docs.json', {
  openapi: '3.0.0',
  info: {
    title: 'Music API',
    version: '1.0.0'
  }
})

import genresRoutes from './features/genres/genres.routes'

app.route('/health', healthRoutes)
app.route('/auth', authRoutes)
app.route('/genres', genresRoutes)

app.get('/docs', Scalar({
  url: '/docs.json'
}))