import { relations } from 'drizzle-orm';
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull().unique(),
  facebookProfile: text('facebook_profile').unique(),
  passwordHash: text('password_hash'),
  authProvider: text('auth_provider').notNull().default('email'),
  displayName: text('display_name').notNull().default("Élève IVOIR'MATHS"),
  schoolLevel: text('school_level').notNull().default('Lycée'),
  dailyGoal: integer('daily_goal').notNull().default(5),
  role: text('role').notNull().default('student'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const userProgress = pgTable('user_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull()
    .unique(),
  favorites: jsonb('favorites').$type<string[]>().notNull().default([]),
  history: jsonb('history').$type<Array<{ formulaId: string; viewedAt: number }>>().notNull().default([]),
  masteredIds: jsonb('mastered_ids').$type<string[]>().notNull().default([]),
  quizScores: jsonb('quiz_scores').$type<Record<string, {
    bestScore: number;
    totalQuestions: number;
    attempts: number;
    lastAttemptAt: number;
  }>>().notNull().default({}),
  stats: jsonb('stats').$type<{
    totalViews: number;
    categoryViews: Record<string, number>;
    quizzesCompleted: number;
    bestChallengeScore: number;
    lastActiveAt: number;
  }>().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const customCategories = pgTable('custom_categories', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  iconKey: text('icon_key').notNull().default('sigma'),
  levelRange: text('level_range').notNull().default('Collège · Lycée'),
  sortOrder: integer('sort_order').notNull().default(100),
  createdByUid: text('created_by_uid'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const customFormulas = pgTable('custom_formulas', {
  id: text('id').primaryKey(),
  categoryId: text('category_id').notNull(),
  title: text('title').notNull(),
  latex: text('latex').notNull(),
  plainSearch: text('plain_search').notNull(),
  level: text('level').notNull().default('Lycée'),
  variables: jsonb('variables').$type<Array<{ symbol: string; meaning: string }>>().notNull().default([]),
  conditions: text('conditions').notNull(),
  example: jsonb('example').$type<{
    statement: string;
    steps: string[];
    result: string;
  }>().notNull(),
  isDeleted: boolean('is_deleted').notNull().default(false),
  createdByUid: text('created_by_uid'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const customExercises = pgTable('custom_exercises', {
  id: text('id').primaryKey(),
  categoryId: text('category_id').notNull(),
  title: text('title').notNull(),
  level: text('level').notNull().default('Lycée'),
  statement: text('statement').notNull(),
  statementLatex: text('statement_latex'),
  hint: text('hint').notNull(),
  steps: jsonb('steps').$type<string[]>().notNull().default([]),
  finalAnswer: text('final_answer').notNull(),
  createdByUid: text('created_by_uid'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const customQuizzes = pgTable('custom_quizzes', {
  id: text('id').primaryKey(),
  categoryId: text('category_id').notNull(),
  question: text('question').notNull(),
  questionLatex: text('question_latex'),
  options: jsonb('options').$type<string[]>().notNull().default([]),
  optionsAreLatex: boolean('options_are_latex').notNull().default(false),
  correctIndex: integer('correct_index').notNull().default(0),
  explanation: text('explanation').notNull(),
  level: text('level').notNull().default('Lycée'),
  createdByUid: text('created_by_uid'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  progress: one(userProgress, {
    fields: [users.id],
    references: [userProgress.userId],
  }),
}));

export const userProgressRelations = relations(userProgress, ({ one }) => ({
  user: one(users, {
    fields: [userProgress.userId],
    references: [users.id],
  }),
}));
