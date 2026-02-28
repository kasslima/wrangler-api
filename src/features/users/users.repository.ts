import { eq } from 'drizzle-orm'
import { users } from '../../core/db/schema'
import { userSchema, User } from './users.model'
import type { getDb } from '../../core/db/db'

type Db = ReturnType<typeof getDb>


export function createUserRepository(db: Db) {
  return {
    async findByEmail(email: string): Promise<User | null> {
      const result = await db.select().from(users).where(eq(users.email, email)).limit(1)

      if (!result || result.length === 0) return null

      return userSchema.parse(result[0])
    },

    async findById(id: string): Promise<User | null> {
      const result = await db.select().from(users).where(eq(users.id, id)).limit(1)

      if (!result || result.length === 0) return null

      return userSchema.parse(result[0])
    },

    async create(user: Omit<User, 'createdAt' | 'updatedAt'>): Promise<User> {
      const result = await db.insert(users).values({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        password: user.password,
        phone: user.phone,
        googleId: user.googleId,
        role: user.role
      }).returning()
      return userSchema.parse(result[0])
    }
  }
}