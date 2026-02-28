import { Context } from 'hono'
import { setCookie, getCookie, deleteCookie } from 'hono/cookie'
import { getDb } from '../../core/db/db'
import { createUserRepository } from '../users/users.repository'
import { createTokenRepository } from './token.repository'
import { createAuthService } from './auth.service'
import { apiResponse } from '../../shared/middleware/api-response'
import { validateBody } from '../../shared/middleware/validate-request'
import { AuthSchema, RegisterSchema, GoogleAuthSchema } from './auth.model'
import { ValidationError, BadRequestError, UnauthorizedError } from '../../shared/middleware/error-handler'
import type { AppEnv } from '../../shared/types'

async function safeParseJson(c: Context): Promise<unknown> {
    try {
        const text = await c.req.text()
        if (!text) return {}
        return JSON.parse(text)
    } catch {
        throw new BadRequestError('Corpo da requisição inválido (JSON malformado)')
    }
}

export const authController = {
    async login(c: Context<AppEnv>) {
        const body = await safeParseJson(c)
        const validation = validateBody(body, AuthSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const { email, password } = validation.data

        console.log(c.env)
        console.log(Object.keys(c.env))

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const { accessToken, refreshToken } = await authService.login(email, password)

        setCookie(c, 'refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 // 7 dias
        })

        return apiResponse(c, { accessToken }, 'Login realizado com sucesso')
    },

    async register(c: Context<AppEnv>) {
        const body = await safeParseJson(c)
        const validation = validateBody(body, RegisterSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const data = validation.data

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const { accessToken, refreshToken } = await authService.register(data)

        setCookie(c, 'refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 // 7 dias
        })

        return apiResponse(c, { accessToken }, 'Cadastro realizado com sucesso')
    },

    async googleAuth(c: Context<AppEnv>) {
        const body = await safeParseJson(c)
        const validation = validateBody(body, GoogleAuthSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const data = validation.data

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const { accessToken, refreshToken } = await authService.googleAuth(data)

        setCookie(c, 'refreshToken', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 // 7 dias
        })

        return apiResponse(c, { accessToken }, 'Autenticação pelo Google realizada com sucesso')
    },

    async refresh(c: Context<AppEnv>) {
        const refreshToken = getCookie(c, 'refreshToken')

        if (!refreshToken) {
            throw new UnauthorizedError('Refresh token não encontrado no cookie')
        }

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const result = await authService.refresh(refreshToken)

        setCookie(c, 'refreshToken', result.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'Strict',
            path: '/',
            maxAge: 7 * 24 * 60 * 60 // 7 dias
        })

        return apiResponse(c, { accessToken: result.accessToken }, 'Token renovado com sucesso')
    },

    async logout(c: Context<AppEnv>) {
        const refreshToken = getCookie(c, 'refreshToken')

        if (!refreshToken) {
            return apiResponse(c, { message: 'Nenhum usuário logado' }, 'Nenhuma sessão ativa')
        }

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const result = await authService.logout(refreshToken)

        deleteCookie(c, 'refreshToken', { path: '/' })

        return apiResponse(c, result, 'Logout realizado com sucesso')
    }
}
