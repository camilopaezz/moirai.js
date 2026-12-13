import 'server-only';
import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

type DB = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { db?: DB };

// Created lazily so `next build` doesn't need DATABASE_URL, and cached on
// globalThis so dev hot reloads don't leak connections.
export const getDb = (): DB => {
  if (globalForDb.db) return globalForDb.db;

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set');
  }

  const client = postgres(url, {
    // Serverless: keep the pool tiny; poolers (Neon/Supabase) do the rest.
    max: 1,
    prepare: false,
  });

  globalForDb.db = drizzle(client, { schema });
  return globalForDb.db;
};
