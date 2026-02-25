export type AppEnv = {
    Bindings: {
        DB: D1Database
        JWT_SECRET: string
        REFRESH_SECRET: string
        NODE_ENV: string
    }
}
