import {
  type AnyPgColumn,
  boolean,
  integer,
  pgTable,
  serial,
  varchar,
} from 'drizzle-orm/pg-core';

// Mirrors the original hand-written migration (01-run-shema.sql).
// judge_id defaults to 1: the seed run (see scripts/seed.ts) keeps had_kill
// NULL, so a fresh run shows "fate is being decided" until the next player
// judges it.
export const run = pgTable('run', {
  runId: serial('run_id').primaryKey(),
  publicId: varchar('public_id', { length: 32 }).notNull().unique(),
  name: varchar('name', { length: 50 }).notNull(),
  whyBlood: varchar('why_blood', { length: 1024 }).notNull(),
  whyKnife: varchar('why_knife', { length: 1024 }).notNull(),
  whatYouDone: varchar('what_you_done', { length: 1024 }).notNull(),
  hadKill: boolean('had_kill'),
  judgeId: integer('judge_id')
    .references((): AnyPgColumn => run.runId)
    .default(1),
});

export type Run = typeof run.$inferSelect;
