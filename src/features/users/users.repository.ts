import { eq } from 'drizzle-orm'
import { users } from '../../core/db/schema'
import { userSchema, type User } from './users.model'
import type { getDb } from '../../core/db/db'

type Db = ReturnType<typeof getDb>

export interface UsersRepository {
  findByEmail(email: string): Promise<User | null>
  findById(id: string): Promise<User | null>
  create(user: Omit<User, 'createdAt' | 'updatedAt'>): Promise<User>
}

export function createUserRepository(db: Db): UsersRepository {

  async function findOne(condition: any): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(condition)
      .limit(1)

    if (result.length === 0) return null

    return userSchema.parse(result[0])
  }

  return {
    async findByEmail(email: string) {
      return findOne(eq(users.email, email))
    },

    async findById(id: string) {
      return findOne(eq(users.id, id))
    },

    async create(user) {
      const result = await db
        .insert(users)
        .values({
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          password: user.password,
          phone: user.phone,
          googleId: user.googleId,
          role: user.role
        })
        .returning()

      return userSchema.parse(result[0])
    }
  }
}