import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'
import type { User } from '../users/users.model'
import { UnauthorizedError } from '../../shared/middleware/error-handler'
import type { TokenRepository } from './token.repository'
import { ConflictError } from '../../shared/middleware/error-handler'
import type { RegisterInput, GoogleAuthInput } from './auth.model'
import { uuidv7 } from 'uuidv7'

export interface AuthService {
  login: (email: string, password: string) => Promise<{ accessToken: string; refreshToken: string }>
  register: (data: RegisterInput) => Promise<{ accessToken: string; refreshToken: string }>
  googleAuth: (data: GoogleAuthInput) => Promise<{ accessToken: string; refreshToken: string }>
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
    findById: (id: string) => Promise<User | null>,
    create: (user: Omit<User, 'createdAt' | 'updatedAt'>) => Promise<User>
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

    async register(data) {
      const existingUser = await userRepository.findByEmail(data.email)

      if (existingUser) {
        throw new ConflictError('E-mail já cadastrado')
      }

      const hashedPassword = await bcrypt.hash(data.password, 10)

      const newUser = await userRepository.create({
        id: uuidv7(),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: hashedPassword,
        phone: data.phone ?? null,
        googleId: null,
        role: data.role
      })

      return generateTokens(newUser)
    },

    async googleAuth(data) {
      let user = await userRepository.findByEmail(data.email)

      if (user) {
        // Log in the user, maybe update googleId if not present
      } else {
        // Create a new user
        user = await userRepository.create({
          id: uuidv7(),
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          password: null,
          phone: null,
          googleId: data.googleId,
          role: 'student'
        })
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