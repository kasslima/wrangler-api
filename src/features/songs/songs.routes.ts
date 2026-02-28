import { createRoute, z } from '@hono/zod-openapi'
import { SongQuerySchema, SongResponseSchema, SongsPaginatedResponseSchema } from './songs.model'
import { ApiResponseSchema, ErrorSchema, CursorQuerySchema, IdParamsSchema } from '../../shared/models'
import { songsController } from './songs.controller'
import { authMiddleware } from '../../shared/middleware/auth.middleware'
import type { AppEnv } from '../../shared/types'
import { createApp } from '../../shared/middleware/validate-request'

const songsRoutes = createApp<AppEnv>()

const getAllRoute = createRoute({
    method: 'get',
    path: '/',
    summary: 'Listar músicas com paginação via cursor',
    request: {
        query: SongQuerySchema
    },
    responses: {
        200: {
            description: 'Lista de músicas retornada com sucesso',
            content: {
                'application/json': {
                    schema: ApiResponseSchema(SongsPaginatedResponseSchema)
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
    }
})

songsRoutes.openapi(getAllRoute, (c) => songsController.getAll(c))

songsRoutes.use('/{id}', authMiddleware)

const getByIdRoute = createRoute({
    method: 'get',
    path: '/{id}',
    summary: 'Listar música por ID',
    request: {
        params: IdParamsSchema,
        headers: z.object({
            Authorization: z.string().openapi('Authorization')
        })
    },
    responses: {
        200: {
            description: 'Música retornada com sucesso',
            content: {
                'application/json': {
                    schema: ApiResponseSchema(SongResponseSchema)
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
        },
        404: {
            description: 'Música não encontrada',
            content: {
                'application/json': { schema: ErrorSchema }
            }
        }
    }
})

songsRoutes.openapi(getByIdRoute, (c) => songsController.getOne(c))

export default songsRoutes
