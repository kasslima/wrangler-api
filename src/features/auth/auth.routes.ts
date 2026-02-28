import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { AuthSchema, RefreshTokenSchema, TokenResponseSchema } from './auth.model'
import { ApiResponseSchema, ErrorSchema } from '../../shared/models'
import { authController } from './auth.controller'
import type { AppEnv } from '../../shared/types'
import { z } from 'zod'

// Sub-app de autenticação. 
const authRoutes = new OpenAPIHono<AppEnv>()

const loginRoute = createRoute({
  method: 'post',
  path: '/login',
  summary: 'Login de usuário',
  // REMOVIDO: request body para evitar que o validador automático do Hono intercepte a requisição.
  // A documentação do body agora é feita apenas via responses para manter o contrato visual no Swagger,
  // mas a validação real ocorre manualmente no Controller para seguir o padrão solicitado.
  responses: {
    200: {
      description: 'Login realizado com sucesso',
      content: {
        'application/json': {
          schema: ApiResponseSchema(TokenResponseSchema)
        }
      }
    },
    400: {
      description: 'Dados inválidos',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    },
    401: {
      description: 'Credenciais inválidas',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    }
  }
})

const refreshRoute = createRoute({
  method: 'post',
  path: '/refresh',
  summary: 'Renovar tokens',
  responses: {
    200: {
      description: 'Token renovado com sucesso',
      content: {
        'application/json': {
          schema: ApiResponseSchema(TokenResponseSchema)
        }
      }
    },
    401: {
      description: 'Token inválido ou expirado',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    }
  }
})

const registerRoute = createRoute({
  method: 'post',
  path: '/register',
  summary: 'Cadastro de usuário',
  responses: {
    200: {
      description: 'Cadastro realizado com sucesso',
      content: {
        'application/json': {
          schema: ApiResponseSchema(TokenResponseSchema)
        }
      }
    },
    400: {
      description: 'Dados inválidos',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    },
    409: {
      description: 'E-mail já cadastrado',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    }
  }
})

const googleAuthRoute = createRoute({
  method: 'post',
  path: '/google',
  summary: 'Login ou cadastro de usuário com Google',
  responses: {
    200: {
      description: 'Autenticação com Google realizada com sucesso',
      content: {
        'application/json': {
          schema: ApiResponseSchema(TokenResponseSchema)
        }
      }
    },
    400: {
      description: 'Dados inválidos',
      content: {
        'application/json': { schema: ErrorSchema }
      }
    }
  }
})

const logoutRoute = createRoute({
  method: 'post',
  path: '/logout',
  summary: 'Logout de usuário',
  responses: {
    200: {
      description: 'Logout realizado com sucesso',
      content: {
        'application/json': {
          schema: ApiResponseSchema(z.object({ message: z.string() }))
        }
      }
    }
  }
})

authRoutes.openapi(loginRoute, (c) => authController.login(c))
authRoutes.openapi(registerRoute, (c) => authController.register(c))
authRoutes.openapi(googleAuthRoute, (c) => authController.googleAuth(c))
authRoutes.openapi(refreshRoute, (c) => authController.refresh(c))
authRoutes.openapi(logoutRoute, (c) => authController.logout(c))

export default authRoutes