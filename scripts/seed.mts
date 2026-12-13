// Inserts the first run so /play has a story to judge. Idempotent.
// Usage: pnpm db:seed   (reads DATABASE_URL from .env)
import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { run } from '../src/db/schema.ts';

const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set');

const client = postgres(url, { max: 1 });
const db = drizzle(client);

const existing = await db.select({ runId: run.runId }).from(run).limit(1);

if (existing.length > 0) {
  console.log('run table already has data, skipping seed');
} else {
  await db.insert(run).values({
    runId: 1,
    publicId: '00000000000000000000000000',
    name: 'The First',
    whyBlood: 'It was there when I woke up',
    whyKnife: 'Someone put it in my hand',
    whatYouDone: 'Nothing I remember',
    hadKill: null,
  });
  // Explicit run_id bypasses the sequence; move it past the seed row.
  await client`SELECT setval(pg_get_serial_sequence('run', 'run_id'), (SELECT max(run_id) FROM run))`;
  console.log('seeded first run');
}

await client.end();
