import { Scalar } from '@scalar/hono-api-reference'
import { cors } from 'hono/cors'
import healthRoutes from './features/health/health.routes'
import authRoutes from './features/auth/auth.routes'
import { globalErrorHandler } from './shared/middleware/api-response'
import { createApp } from './shared/middleware/validate-request'

export const app = createApp()

app.use('*', cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

app.onError(globalErrorHandler)

app.doc('/docs.json', {
  openapi: '3.0.0',
  info: {
    title: 'Music API',
    version: '1.0.0'
  }
})

import genresRoutes from './features/genres/genres.routes'
import songsRoutes from './features/songs/songs.routes'
import usersRoutes from './features/users/users.routes'

app.route('/health', healthRoutes)
app.route('/auth', authRoutes)
app.route('/users', usersRoutes)
app.route('/genres', genresRoutes)
app.route('/songs', songsRoutes)

app.get('/docs', Scalar({
  url: '/docs.json'
}))