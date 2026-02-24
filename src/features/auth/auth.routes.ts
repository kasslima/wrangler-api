import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { z } from 'zod'
import { AuthSchema } from './auth.model'
import { getDb } from '../../core/db/db'
import { createUserRepository } from '../users/users.repository'
import { createAuthService } from './auth.service'
import { validateBody } from '../../shared/middleware/validate-request'
import { errorResponse } from '../../shared/middleware/api-response'

const errorSchema = z.object({
  message: z.string()
})


type AppEnv = {
  Bindings: {
    DB: D1Database
    JWT_SECRET: string
  }
}

const authRoutes = new OpenAPIHono<AppEnv>()


const loginRoute = createRoute({
  method: 'post',
  path: '/login',
  request: {
    body: {
      content: {
        'application/json': {
          schema: AuthSchema
        }
      }
    }
  },
  responses: {
    200: {
      description: 'Login successful',
      content: {
        'application/json': {
          schema: z.object({
            token: z.string()
          })
        }
      }
    },
    400: {
      description: 'Invalid request body',
      content: {
        'application/json': { schema: errorSchema }
      }
    },
    401: {
      description: 'Invalid credentials',
      content: {
        'application/json': { schema: errorSchema }
      }
    },
    500: {
      description: 'Internal server error',
      content: {
        'application/json': { schema: errorSchema }
      }
    }
  }
})

authRoutes.openapi(loginRoute, async (c) => {
  try {
    const body = c.req.valid('json')

    const validation = validateBody(body, AuthSchema)
    if (!validation.success) return errorResponse(400, validation.errors)

    const db = getDb(c.env)
    const userRepo = createUserRepository(db)
    const authService = createAuthService(userRepo)

    const result = await authService.login(validation.data.email, validation.data.password)

    return c.json({ token: result.token }, 200)
  } catch (err: any) {
    if (err.message === 'Invalid credentials') {
      return c.json({ message: err.message }, 401)
    }
    return c.json({ message: 'Internal server error' }, 500)
  }
})

const logoutRoute = createRoute({
  method: 'post',
  path: '/logout',
  responses: {
    200: {
      description: 'Logout successful',
      content: {
        'application/json': {
          schema: z.object({
            message: z.string()
          })
        }
      }
    },
    401: {
      description: 'Unauthorized',
      content: {
        'application/json': { schema: errorSchema }
      }
    },
    500: {
      description: 'Internal server error',
      content: {
        'application/json': { schema: errorSchema }
      }
    }
  }
})

authRoutes.openapi(logoutRoute, async (c) => {
  try {
    const db = getDb(c.env)
    const userRepo = createUserRepository(db)
    const authService = createAuthService(userRepo)

    const token = c.req.header('Authorization')
    const result = await authService.logout()

    return c.json(result, 200)
  } catch (err: any) {
    if (err.message === 'Unauthorized') {
      return c.json({ message: err.message }, 401)
    }
    return c.json({ message: 'Internal server error' }, 500)
  }
})

export default authRoutes