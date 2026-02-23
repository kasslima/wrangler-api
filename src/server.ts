import { serve } from '@hono/node-server'
import { app } from './app'

const port = 3000

serve({
  fetch: app.fetch,
  port
})

console.log(`Server running on http://localhost:${port}`)
console.log(`Docs available at http://localhost:${port}/docs`)