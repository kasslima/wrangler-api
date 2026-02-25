import { Context } from "hono"
import { ContentfulStatusCode, StatusCode } from "hono/utils/http-status"
import { HttpError, ValidationError } from "./error-handler"

export interface ApiResponse<T> {
    result: T
    message: string
}

export function apiResponse<T>(c: Context, data: T, message: string) {
    return c.json({
        result: data,
        message
    }, 200)
}

export function createdResponse<T = unknown>(c: Context, data: T, message: string) {
    return c.json({
        result: data,
        message
    }, 201)
}

export function noContentResponse(c: Context) {
    return c.body(null, 204)
}

export function errorResponse(c: Context, status: ContentfulStatusCode, message: string, errors?: Record<string, string[]>) {
    return c.json({
        message,
        ...(errors && { errors })
    }, status)
}

export function globalErrorHandler(err: Error, c: Context) {
    if (err instanceof ValidationError) {
        console.log('ValidationError caught:', err.errors)
        return c.json({
            message: err.message,
            errors: err.errors
        }, 400)
    }

    if (err instanceof HttpError) {
        return c.json({
            message: err.message
        }, err.statusCode as any)
    }

    console.error(`[Error] ${err.stack || err.message}`)

    return c.json({
        message: "Erro interno do servidor"
    }, 500)
}
