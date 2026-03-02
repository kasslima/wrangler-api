import { createRoute, z } from '@hono/zod-openapi'
import { UserProgressResponseSchema, CreateProgressSchema } from './progress/progress.model'
import { ApiResponseSchema, ErrorSchema } from '../../shared/models'
import { authMiddleware } from '../../shared/middleware/auth.middleware'
import type { AppEnv } from '../../shared/types'
import { createApp } from '../../shared/middleware/validate-request'
import { progressController } from './users.controller'

const usersRoutes = createApp<AppEnv>()

usersRoutes.use('/*', authMiddleware)

const getProgressRoute = createRoute({
    method: 'get',
    path: '/me/progress',
    summary: 'Buscar progresso do usuário autenticado',
    description: 'Retorna o progresso de todas as músicas do usuário logado, incluindo desbloqueios, melhor pontuação e acurácia.',
    security: [{ bearerAuth: [] }],
    request: {
        headers: z.object({
            Authorization: z.string().openapi({ example: 'Bearer eyJhbGci...' })
        })
    },
    responses: {
        200: {
            description: 'Progresso retornado com sucesso',
            content: {
                'application/json': {
                    schema: ApiResponseSchema(z.array(UserProgressResponseSchema))
                }
            }
        },
        401: {
            description: 'Não autorizado — token ausente ou inválido',
            content: {
                'application/json': { schema: ErrorSchema }
            }
        }
    }
})

const saveProgressRoute = createRoute({
    method: 'post',
    path: '/me/progress',
    summary: 'Salvar resultado de uma sessão de prática',
    description: 'Cria ou atualiza o progresso do usuário para uma música. Se o novo score ou acurácia for maior que o anterior, substitui. Incrementa o total de sessões.',
    security: [{ bearerAuth: [] }],
    request: {
        headers: z.object({
            Authorization: z.string().openapi({ example: 'Bearer eyJhbGci...' })
        }),
        body: {
            content: {
                'application/json': {
                    schema: CreateProgressSchema
                }
            }
        }
    },
    responses: {
        200: {
            description: 'Progresso salvo com sucesso',
            content: {
                'application/json': {
                    schema: ApiResponseSchema(UserProgressResponseSchema)
                }
            }
        },
        400: {
            description: 'Body inválido',
            content: {
                'application/json': { schema: ErrorSchema }
            }
        },
        401: {
            description: 'Não autorizado — token ausente ou inválido',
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

usersRoutes.openapi(getProgressRoute, (c) => progressController.getProgress(c))
usersRoutes.openapi(saveProgressRoute, (c) => progressController.saveProgress(c))

export default usersRoutes