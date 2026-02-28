import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text, real } from 'drizzle-orm/sqlite-core'

// ----------------------------------------
// USERS (já existente, referência)
// ----------------------------------------
export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password'),
  phone: text('phone'),
  googleId: text('google_id').unique(),
  role: text('role').notNull().default('student'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

export const refreshTokens = sqliteTable('refresh_tokens', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  token: text('token').notNull().unique(),
  expiresAt: text('expires_at').notNull(),
  revoked: integer('revoked').default(0),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// GENRES
// Ex: { id: 'rock', name: 'Rock', slug: 'rock' }
// ----------------------------------------
export const genres = sqliteTable('genres', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  active: integer('active').default(1),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// SONGS
// status: 'pending' | 'published' | 'rejected'
// difficulty: 'easy' | 'medium' | 'hard'
//   easy   = acordes
//   medium = tabs simplificadas
//   hard   = tabs completas
// sourceType: 'admin' | 'user_request'
// ----------------------------------------
export const songs = sqliteTable('songs', {
  id: text('id').primaryKey(),
  genreId: text('genre_id').notNull().references(() => genres.id),
  title: text('title').notNull(),
  artist: text('artist').notNull(),
  difficulty: text('difficulty', { enum: ['easy', 'medium', 'hard'] }).notNull(),
  bpm: integer('bpm').notNull(),
  durationMs: integer('duration_ms').notNull(),
  status: text('status').notNull().default('pending'), // 'pending' | 'published' | 'rejected'
  sourceType: text('source_type').notNull().default('admin'), // 'admin' | 'user_request'
  requestedBy: text('requested_by').references(() => users.id), // preenchido se sourceType = 'user_request'
  youtubeUrl: text('youtube_url'),
  orderInTrack: integer('order_in_track').notNull().default(0), // posição na trilha do gênero+dificuldade
  unlockThreshold: integer('unlock_threshold').notNull().default(70), // % mínimo pra desbloquear próxima
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// SONG NOTES
// Uma linha por evento musical da música.
// type: 'note' | 'chord' | 'tab'
//   note  = nota única (ex: detecção de pitch simples)
//   chord = acorde (ex: ['E2','G2','B2']) — fácil
//   tab   = nota com corda/casa (ex: string 6, fret 0) — médio/difícil
//
// value: formato depende do type:
//   note  -> "E4"
//   chord -> '["E2","G2","B2"]'  (JSON array serializado)
//   tab   -> '[{"string":6,"fret":0},{"string":5,"fret":2}]'
//
// finger: dica de dedilhado opcional, JSON serializado
// ----------------------------------------
export const songNotes = sqliteTable('song_notes', {
  id: text('id').primaryKey(),
  songId: text('song_id').notNull().references(() => songs.id),
  timeMs: integer('time_ms').notNull(),     // quando o tile deve aparecer na zona de acerto
  durationMs: integer('duration_ms').notNull(), // duração da nota/acorde
  type: text('type').notNull(),             // 'note' | 'chord' | 'tab'
  value: text('value').notNull(),           // conteúdo serializado conforme type acima
  finger: text('finger'),                   // dica de dedilhado, opcional
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// SONG THEORY CONTENT
// Micro-conteúdos teóricos exibidos antes de cada música.
// order: ordem de exibição das telas (1, 2, 3...)
// contentType: 'text' | 'image' | 'diagram'
// ----------------------------------------
export const songTheory = sqliteTable('song_theory', {
  id: text('id').primaryKey(),
  songId: text('song_id').notNull().references(() => songs.id),
  order: integer('order').notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),            // texto explicativo
  contentType: text('content_type').notNull().default('text'), // 'text' | 'image' | 'diagram'
  mediaUrl: text('media_url'),             // URL de imagem/diagrama se contentType != 'text'
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// USER PROGRESS
// Progresso do usuário por música.
// unlocked: 0 = bloqueada, 1 = desbloqueada
// A primeira música de cada trilha começa desbloqueada (seed).
// ----------------------------------------
export const userProgress = sqliteTable('user_progress', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  songId: text('song_id').notNull().references(() => songs.id),
  unlocked: integer('unlocked').notNull().default(0),
  bestScore: integer('best_score').default(0),          // melhor pontuação absoluta
  bestAccuracy: real('best_accuracy').default(0),        // melhor % de acerto (0.0 a 1.0)
  totalSessions: integer('total_sessions').default(0),
  lastPlayedAt: text('last_played_at'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// SESSIONS
// Histórico de cada sessão de prática.
// notesHit / notesMissed: contagem para calcular accuracy
// accuracyData: JSON com detalhes nota a nota (opcional, para análise futura)
// ----------------------------------------
export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  songId: text('song_id').notNull().references(() => songs.id),
  score: integer('score').notNull().default(0),
  accuracy: real('accuracy').notNull().default(0),       // 0.0 a 1.0
  notesHit: integer('notes_hit').notNull().default(0),
  notesMissed: integer('notes_missed').notNull().default(0),
  durationMs: integer('duration_ms').notNull().default(0), // quanto tempo durou a sessão
  completed: integer('completed').notNull().default(0),    // 1 = tocou até o fim
  accuracyData: text('accuracy_data'),                     // JSON serializado, opcional
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

// ----------------------------------------
// SONG REQUESTS
// Controle de requisições de músicas por usuários.
// status: 'pending' | 'processing' | 'approved' | 'rejected'
// ----------------------------------------
export const songRequests = sqliteTable('song_requests', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  youtubeUrl: text('youtube_url').notNull(),
  title: text('title'),                   // sugerido pelo usuário
  artist: text('artist'),                 // sugerido pelo usuário
  genreId: text('genre_id').references(() => genres.id),
  status: text('status').notNull().default('pending'), // 'pending' | 'processing' | 'approved' | 'rejected'
  reviewedBy: text('reviewed_by').references(() => users.id), // admin que aprovou/rejeitou
  reviewNote: text('review_note'),        // motivo de rejeição, etc.
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})