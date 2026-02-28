import { createRoute } from '@hono/zod-openapi'
import { GenresPaginatedResponseSchema } from './genres.model'
import { ApiResponseSchema, ErrorSchema, CursorQuerySchema } from '../../shared/models'
import { genresController } from './genres.controller'
import { authMiddleware } from '../../shared/middleware/auth.middleware'
import { z } from '@hono/zod-openapi'
import type { AppEnv } from '../../shared/types'
import { createApp } from '../../shared/middleware/validate-request'

const genresRoutes = createApp<AppEnv>()

// Aplicamos o middleware de validação JWT para proteger todas as rotas de genres
genresRoutes.use('*', authMiddleware)

const getAllRoute = createRoute({
    method: 'get',
    path: '/',
    summary: 'Listar gêneros com paginação via cursor',
    request: {
        query: CursorQuerySchema,
        headers: z.object({
            Authorization: z.string().openapi('Authorization')
        })
    },
    responses: {
        200: {
            description: 'Lista de gêneros retornada com sucesso',
            content: {
                'application/json': {
                    schema: ApiResponseSchema(GenresPaginatedResponseSchema)
                }
            }
        },
        400: {
            description: 'Parâmetros de query inválidos',
            content: {
                'application/json': { schema: ErrorSchema }
            }
        },
        401: {
            description: 'Não autorizado (Token ausente ou inválido)',
            content: {
                'application/json': { schema: ErrorSchema }
            }
        }
    }
})

genresRoutes.openapi(getAllRoute, (c) => genresController.getAll(c))

export default genresRoutes
