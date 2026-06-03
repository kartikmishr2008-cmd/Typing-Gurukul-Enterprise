import { pgTable, serial, text, integer, boolean, timestamp } from 'drizzle-orm/pg-core';

export const lessonProgress = pgTable('lesson_progress', {
  id: serial('id').primaryKey(),
  playerId: text('player_id').default('guest'),
  courseId: text('course_id').notNull(),
  lessonId: text('lesson_id').notNull(),
  wpm: integer('wpm').default(0),
  accuracy: integer('accuracy').default(0),
  completed: boolean('completed').default(false),
  attempts: integer('attempts').default(0),
  bestWpm: integer('best_wpm').default(0),
  completedAt: timestamp('completed_at'),
});

export const typingSessions = pgTable('typing_sessions', {
  id: serial('id').primaryKey(),
  playerId: text('player_id').default('guest'),
  wpm: integer('wpm').notNull(),
  accuracy: integer('accuracy').notNull(),
  duration: integer('duration').notNull(),
  charsTyped: integer('chars_typed').default(0),
  errors: integer('errors').default(0),
  createdAt: timestamp('created_at').defaultNow(),
});

export const keyErrors = pgTable('key_errors', {
  id: serial('id').primaryKey(),
  playerId: text('player_id').default('guest'),
  key: text('key').notNull(),
  errorCount: integer('error_count').default(0),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const achievements = pgTable('achievements', {
  id: serial('id').primaryKey(),
  playerId: text('player_id').default('guest'),
  achievementId: text('achievement_id').notNull(),
  unlockedAt: timestamp('unlocked_at').defaultNow(),
});
