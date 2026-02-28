import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/d1'
import { songNotes } from '../../../core/db/schema'
import type { SongNoteResponse } from './notes.model'

export interface NotesRepository {
    findBySongId: (songId: string) => Promise<SongNoteResponse[]>
}

export function createNotesRepository(db: ReturnType<typeof drizzle>): NotesRepository {
    return {
        async findBySongId(songId: string) {
            const result = await db
                .select({
                    id: songNotes.id,
                    timeMs: songNotes.timeMs,
                    durationMs: songNotes.durationMs,
                    type: songNotes.type,
                    value: songNotes.value,
                    finger: songNotes.finger,
                })
                .from(songNotes)
                .where(eq(songNotes.songId, songId))
                .orderBy(songNotes.timeMs)

            return result
        }
    }
}