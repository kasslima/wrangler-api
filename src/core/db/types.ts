import { InferSelectModel, InferInsertModel } from 'drizzle-orm'
import { users, refreshTokens } from './schema'

export type User = InferSelectModel<typeof users>
export type NewUser = InferInsertModel<typeof users>

export type RefreshToken = InferSelectModel<typeof refreshTokens>
export type NewRefreshToken = InferInsertModel<typeof refreshTokens>