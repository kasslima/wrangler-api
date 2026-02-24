import { HttpError } from "./error-handler"

export interface ApiResponse<T> {
    result: T
    message: string
}

export function apiResponse<T>(data: T, message: string): Response {
    return Response.json({
        result: data,
        message
    }, {
        status: 200
    })
}

export function createdResponse<T = unknown>(data: T, message: string): Response {
    return Response.json({
        result: data,
        message
    }, {
        status: 201
    })
}


export function noContentResponse(): Response {
    return new Response(null, {
        status: 204
    })
}

export function errorResponse(status: number, errors: Record<string, string[]>): Response {
    return Response.json({
        message: "Dados inválidos",
        errors
    }, {
        status
    })
}

export function handleError(error: unknown): Response {
    if (error instanceof HttpError) {
        return Response.json({
            message: error.message
        }, {
            status: error.statusCode
        })
    }

    console.error(error)

    return Response.json({
        message: "Erro interno do servidor"
    }, {
        status: 500
    })
}

