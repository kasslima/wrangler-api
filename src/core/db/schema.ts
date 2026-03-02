import { sql } from 'drizzle-orm'
import { integer, sqliteTable, text, real } from 'drizzle-orm/sqlite-core'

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

export const genres = sqliteTable('genres', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  active: integer('active').default(1),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

export const songs = sqliteTable('songs', {
  id: text('id').primaryKey(),
  genreId: text('genre_id').notNull().references(() => genres.id),
  title: text('title').notNull(),
  artist: text('artist').notNull(),
  difficulty: text('difficulty', { enum: ['easy', 'medium', 'hard'] }).notNull(),
  bpm: integer('bpm').notNull(),
  durationMs: integer('duration_ms').notNull(),
  status: text('status').notNull().default('pending'),
  sourceType: text('source_type').notNull().default('admin'),
  requestedBy: text('requested_by').references(() => users.id),
  youtubeUrl: text('youtube_url'),
  orderInTrack: integer('order_in_track').notNull().default(0),
  unlockThreshold: integer('unlock_threshold').notNull().default(70),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

export const songNotes = sqliteTable('song_notes', {
  id: text('id').primaryKey(),
  songId: text('song_id').notNull().references(() => songs.id),
  timeMs: integer('time_ms').notNull(),
  durationMs: integer('duration_ms').notNull(),
  type: text('type', { enum: ['note', 'chord', 'tab'] }).notNull(),
  value: text('value').notNull(),
  finger: text('finger'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})


export const songTheory = sqliteTable('song_theory', {
  id: text('id').primaryKey(),
  songId: text('song_id').notNull().references(() => songs.id),
  order: integer('order').notNull(),
  title: text('title').notNull(),
  body: text('body').notNull(),
  contentType: text('content_type', { enum: ['text', 'image', 'diagram'] }).notNull().default('text'),
  mediaUrl: text('media_url'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

export const userProgress = sqliteTable('user_progress', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  songId: text('song_id').notNull().references(() => songs.id),
  unlocked: integer('unlocked').notNull().default(0),
  bestScore: integer('best_score').notNull().default(0),
  bestAccuracy: real('best_accuracy').notNull().default(0),
  totalSessions: integer('total_sessions').notNull().default(0),
  lastPlayedAt: text('last_played_at'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  songId: text('song_id').notNull().references(() => songs.id),
  score: integer('score').notNull().default(0),
  accuracy: real('accuracy').notNull().default(0),
  notesHit: integer('notes_hit').notNull().default(0),
  notesMissed: integer('notes_missed').notNull().default(0),
  durationMs: integer('duration_ms').notNull().default(0),
  completed: integer('completed').notNull().default(0),
  accuracyData: text('accuracy_data'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
})

export const songRequests = sqliteTable('song_requests', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id),
  youtubeUrl: text('youtube_url').notNull(),
  title: text('title'),
  artist: text('artist'),
  genreId: text('genre_id').references(() => genres.id),
  status: text('status').notNull().default('pending'),
  reviewedBy: text('reviewed_by').references(() => users.id),
  reviewNote: text('review_note'),
  createdAt: text('created_at').default(sql`(datetime('now'))`),
  updatedAt: text('updated_at').default(sql`(datetime('now'))`),
})