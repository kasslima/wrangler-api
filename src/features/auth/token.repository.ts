import { eq, and } from 'drizzle-orm'
import { refreshTokens } from '../../core/db/schema'
import type { getDb } from '../../core/db/db'
import type { NewRefreshToken, RefreshToken } from '../../core/db/types'

type Db = ReturnType<typeof getDb>

export interface TokenRepository {
    create: (data: NewRefreshToken) => Promise<RefreshToken>
    findByToken: (token: string) => Promise<RefreshToken | undefined>
    revokeByToken: (token: string) => Promise<void>
    revokeAllByUser: (userId: string) => Promise<void>
}

export function createTokenRepository(db: Db): TokenRepository {
    return {
        async create(data: NewRefreshToken): Promise<RefreshToken> {
            const result = await db.insert(refreshTokens).values(data).returning().get()
            if (!result) throw new Error('Falha ao criar refresh token')
            return result
        },

        async findByToken(token: string): Promise<RefreshToken | undefined> {
            return db.query.refreshTokens.findFirst({
                where: and(
                    eq(refreshTokens.token, token),
                    eq(refreshTokens.revoked, 0)
                )
            })
        },

        async revokeByToken(token: string): Promise<void> {
            await db.update(refreshTokens)
                .set({ revoked: 1 })
                .where(eq(refreshTokens.token, token))
        },

        async revokeAllByUser(userId: string): Promise<void> {
            await db.update(refreshTokens)
                .set({ revoked: 1 })
                .where(eq(refreshTokens.userId, userId))
        }
    }
}
