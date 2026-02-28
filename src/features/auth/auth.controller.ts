import { Context } from 'hono'
import { getDb } from '../../core/db/db'
import { createUserRepository } from '../users/users.repository'
import { createTokenRepository } from './token.repository'
import { createAuthService } from './auth.service'
import { apiResponse } from '../../shared/middleware/api-response'
import { validateBody } from '../../shared/middleware/validate-request'
import { AuthSchema, RefreshTokenSchema, RegisterSchema, GoogleAuthSchema } from './auth.model'
import { ValidationError, BadRequestError, ConflictError } from '../../shared/middleware/error-handler'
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

        const result = await authService.login(email, password)

        return apiResponse(c, result, 'Login realizado com sucesso')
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

        const result = await authService.register(data)

        return apiResponse(c, result, 'Cadastro realizado com sucesso')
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

        const result = await authService.googleAuth(data)

        return apiResponse(c, result, 'Autenticação pelo Google realizada com sucesso')
    },

    async refresh(c: Context<AppEnv>) {
        const body = await safeParseJson(c)
        const validation = validateBody(body, RefreshTokenSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const { refreshToken } = validation.data

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const result = await authService.refresh(refreshToken)

        return apiResponse(c, result, 'Token renovado com sucesso')
    },

    async logout(c: Context<AppEnv>) {
        const body = await safeParseJson(c)
        const validation = validateBody(body, RefreshTokenSchema)

        if (!validation.success) {
            throw new ValidationError(validation.errors)
        }

        const { refreshToken } = validation.data

        const db = getDb(c.env)
        const userRepo = createUserRepository(db)
        const tokenRepo = createTokenRepository(db)
        const authService = createAuthService(userRepo, tokenRepo, {
            jwtSecret: c.env.JWT_SECRET
        })

        const result = await authService.logout(refreshToken)

        return apiResponse(c, result, 'Logout realizado com sucesso')
    }
}
