import { drizzle } from 'drizzle-orm/d1'
import { eq } from 'drizzle-orm'
import { users } from '../../core/db/schema'
import type { NewUser, User } from '../../core/db/types'

export async function createUser(db: D1Database, data: NewUser): Promise<User> {
  const result = await drizzle(db)
    .insert(users)
    .values(data)
    .returning()

  return result[0]
}

export async function updateUser(db: D1Database, id: number, data: Partial<NewUser>): Promise<User> {
  const result = await drizzle(db)
    .update(users)
    .set({
      ...data,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(users.id, id))
    .returning()

  return result[0]
}