import { eq } from 'drizzle-orm'
import { users } from '../../core/db/schema'
import { userSchema, User } from './users.modal'
import type { getDb } from '../../core/db/db'

type Db = ReturnType<typeof getDb>


export function createUserRepository(db: Db) {
  return {
    async findByEmail(email: string): Promise<User | null> {
      const result = await db.query.users.findFirst({
        where: eq(users.email, email),
      })

      if (!result) return null

      return userSchema.parse(result)
    }
  }
}