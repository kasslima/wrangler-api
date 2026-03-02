import type { ProgressRepository } from './progress/progress.repository'
import type { CreateProgress, UserProgressResponse } from './progress/progress.model'

export interface ProgressService {
    getProgress: (userId: string) => Promise<UserProgressResponse[]>
    saveProgress: (userId: string, data: CreateProgress) => Promise<UserProgressResponse>
}

export function createProgressService(progressRepository: ProgressRepository): ProgressService {
    return {
        async getProgress(userId: string) {
            return progressRepository.findByUserId(userId)
        },

        async saveProgress(userId: string, data: CreateProgress) {
            return progressRepository.upsert(userId, data)
        }
    }
}