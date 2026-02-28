import { createRoute } from '@hono/zod-openapi'
import { SongQuerySchema, SongsPaginatedResponseSchema } from './songs.model'
import { ApiResponseSchema, ErrorSchema, CursorQuerySchema } from '../../shared/models'
import { songsController } from './songs.controller'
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

songsRoutes.openapi(getAllRoute, (c) => songsController.getAll(c))

export default songsRoutes
