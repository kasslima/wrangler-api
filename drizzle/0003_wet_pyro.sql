CREATE TABLE `genres` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`active` integer DEFAULT 1,
	`created_at` text DEFAULT (datetime('now'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `genres_slug_unique` ON `genres` (`slug`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`song_id` text NOT NULL,
	`score` integer DEFAULT 0 NOT NULL,
	`accuracy` real DEFAULT 0 NOT NULL,
	`notes_hit` integer DEFAULT 0 NOT NULL,
	`notes_missed` integer DEFAULT 0 NOT NULL,
	`duration_ms` integer DEFAULT 0 NOT NULL,
	`completed` integer DEFAULT 0 NOT NULL,
	`accuracy_data` text,
	`created_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `song_notes` (
	`id` text PRIMARY KEY NOT NULL,
	`song_id` text NOT NULL,
	`time_ms` integer NOT NULL,
	`duration_ms` integer NOT NULL,
	`type` text NOT NULL,
	`value` text NOT NULL,
	`finger` text,
	`created_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `song_requests` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`youtube_url` text NOT NULL,
	`title` text,
	`artist` text,
	`genre_id` text,
	`status` text DEFAULT 'pending' NOT NULL,
	`reviewed_by` text,
	`review_note` text,
	`created_at` text DEFAULT (datetime('now')),
	`updated_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`genre_id`) REFERENCES `genres`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`reviewed_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `song_theory` (
	`id` text PRIMARY KEY NOT NULL,
	`song_id` text NOT NULL,
	`order` integer NOT NULL,
	`title` text NOT NULL,
	`body` text NOT NULL,
	`content_type` text DEFAULT 'text' NOT NULL,
	`media_url` text,
	`created_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `songs` (
	`id` text PRIMARY KEY NOT NULL,
	`genre_id` text NOT NULL,
	`title` text NOT NULL,
	`artist` text NOT NULL,
	`difficulty` text NOT NULL,
	`bpm` integer NOT NULL,
	`duration_ms` integer NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	`source_type` text DEFAULT 'admin' NOT NULL,
	`requested_by` text,
	`youtube_url` text,
	`order_in_track` integer DEFAULT 0 NOT NULL,
	`unlock_threshold` integer DEFAULT 70 NOT NULL,
	`created_at` text DEFAULT (datetime('now')),
	`updated_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`genre_id`) REFERENCES `genres`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`requested_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `user_progress` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`song_id` text NOT NULL,
	`unlocked` integer DEFAULT 0 NOT NULL,
	`best_score` integer DEFAULT 0,
	`best_accuracy` real DEFAULT 0,
	`total_sessions` integer DEFAULT 0,
	`last_played_at` text,
	`created_at` text DEFAULT (datetime('now')),
	`updated_at` text DEFAULT (datetime('now')),
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`song_id`) REFERENCES `songs`(`id`) ON UPDATE no action ON DELETE no action
);
