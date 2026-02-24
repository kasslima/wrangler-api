import argon2 from 'argon2'
import jwt from 'jsonwebtoken'
import type { User } from '../users/users.modal'

const JWT_SECRET = 'seu-secret-aqui'

export function createAuthService(userRepository: {
  findByEmail: (email: string) => Promise<User | null>
}) {
  return {
    async login(email: string, password: string) {
      const user = await userRepository.findByEmail(email)

      if (!user || !user.password) {
        throw new Error('Invalid credentials')
      }

      const isValid = await argon2.verify(user.password, password)

      if (!isValid) {
        throw new Error('Invalid credentials')
      }

      const token = jwt.sign(
        {
          sub: user.id,
          email: user.email,
          role: user.role,
        },
        JWT_SECRET,
        { expiresIn: '15m' }
      )

      return { token }
    },

    async logout() {
      return { message: 'Logged out' }
    }
  }
}