import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id:        integer('id').primaryKey({ autoIncrement: true }),
  firstName: text('first_name').notNull(),
  lastName:  text('last_name').notNull(),
  email:     text('email').notNull().unique(),
  password:  text('password'),
  phone:     text('phone'),
  googleId:  text('google_id').unique(),
  role: text('role').notNull().default('student'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

export const refreshTokens = sqliteTable('refresh_tokens', {
  id:        integer('id').primaryKey({ autoIncrement: true }),
  userId:    integer('user_id').notNull().references(() => users.id),
  token:     text('token').notNull().unique(),
  expiresAt: text('expires_at').notNull(),
  revoked:   integer('revoked').default(0),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})