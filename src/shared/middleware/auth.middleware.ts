import { jwtVerify } from 'jose'
import { Context, Next } from 'hono'
import { UnauthorizedError } from './error-handler'
import type { AppEnv } from '../types'
import type { TokenPayload } from '../../features/auth/auth.service'

export const authMiddleware = async (c: Context<AppEnv>, next: Next) => {
    const authHeader = c.req.header('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new UnauthorizedError('Token ausente ou mal formatado')
    }

    const token = authHeader.split(' ')[1]

    try {
        const secret = new TextEncoder().encode(c.env.JWT_SECRET)
        const { payload } = await jwtVerify(token, secret)

        c.set('user', payload as TokenPayload)
        await next()
    } catch (error) {
        throw new UnauthorizedError('Token inválido ou expirado')
    }
}
