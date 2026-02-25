import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import type { User } from '../users/users.model'
import { UnauthorizedError } from '../../shared/middleware/error-handler'
import type { TokenRepository } from './token.repository'

export interface AuthService {
  login: (email: string, password: string) => Promise<{ accessToken: string; refreshToken: string }>
  refresh: (refreshToken: string) => Promise<{ accessToken: string; refreshToken: string }>
  logout: (refreshToken: string) => Promise<{ message: string }>
}

export type TokenPayload = {
  sub: string
  email: string
  role: string
}

export function createAuthService(
  userRepository: {
    findByEmail: (email: string) => Promise<User | null>,
    findById: (id: string) => Promise<User | null>
  },
  tokenRepository: TokenRepository,
  config: { jwtSecret: string }
): AuthService {
  const generateTokens = async (user: User): Promise<{ accessToken: string; refreshToken: string }> => {
    const payload: TokenPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    }

    const secret = new TextEncoder().encode(config.jwtSecret)

    const accessToken = await new SignJWT(payload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('15m')
      .sign(secret)

    const refreshToken = crypto.randomUUID()
    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7) // 7 days

    await tokenRepository.create({
      id: crypto.randomUUID(),
      userId: user.id,
      token: refreshToken,
      expiresAt: expiresAt.toISOString(),
      revoked: 0
    })

    return { accessToken, refreshToken }
  }

  return {
    async login(email, password) {
      const user = await userRepository.findByEmail(email)

      if (!user || !user.password) {
        throw new UnauthorizedError('Credenciais inválidas')
      }

      const isValid = await bcrypt.compare(password, user.password)

      if (!isValid) {
        throw new UnauthorizedError('Credenciais inválidas')
      }

      return generateTokens(user)
    },

    async refresh(refreshToken) {
      const tokenData = await tokenRepository.findByToken(refreshToken)

      if (!tokenData) {
        throw new UnauthorizedError('Refresh token inválido ou expirado')
      }

      const expiresAtString = tokenData.expiresAt
      if (expiresAtString && new Date(expiresAtString) < new Date()) {
        throw new UnauthorizedError('Refresh token inválido ou expirado')
      }

      const user = await userRepository.findById(tokenData.userId)

      if (!user) {
        throw new UnauthorizedError('Usuário não encontrado')
      }

      // Revoke old token
      await tokenRepository.revokeByToken(refreshToken)

      return generateTokens(user)
    },

    async logout(refreshToken) {
      await tokenRepository.revokeByToken(refreshToken)
      return { message: 'Deslogado com sucesso' }
    }
  }
}