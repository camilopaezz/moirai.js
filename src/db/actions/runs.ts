import 'server-only';
import { desc, eq } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { Ulid } from 'id128';
import { getDb } from '..';
import { run, type Run } from '../schema';

export type { Run };
export type RunCreator = Omit<Run, 'runId' | 'publicId' | 'judgeId'>;
export type SafeRun = Omit<Run, 'runId' | 'judgeId'>;

export const getLatestRunData = async () => {
  const [latestRun] = await getDb()
    .select({
      name: run.name,
      whyBlood: run.whyBlood,
      whyKnife: run.whyKnife,
      whatYouDone: run.whatYouDone,
      hadKill: run.hadKill,
    })
    .from(run)
    .orderBy(desc(run.runId))
    .limit(1);

  return latestRun ?? null;
};

export const createRun = async (
  runData: RunCreator,
): Promise<Pick<Run, 'publicId'>> => {
  const db = getDb();

  return db.transaction(async (tx) => {
    const [latest] = await tx
      .select({ runId: run.runId })
      .from(run)
      .orderBy(desc(run.runId))
      .limit(1);

    const [newRun] = await tx
      .insert(run)
      .values({ ...runData, publicId: Ulid.generate().toCanonical() })
      .returning({ publicId: run.publicId, runId: run.runId });

    if (latest) {
      await tx
        .update(run)
        .set({ judgeId: newRun.runId })
        .where(eq(run.runId, latest.runId));
    }

    return { publicId: newRun.publicId };
  });
};

/** `'error'` if the code is unknown, otherwise the judge's verdict (null = pending). */
export const getFateById = async (id: string) => {
  const judge = alias(run, 'run_judge');

  const [result] = await getDb()
    .select({ beenKilled: judge.hadKill })
    .from(run)
    .innerJoin(judge, eq(run.judgeId, judge.runId))
    .where(eq(run.publicId, id))
    .limit(1);

  if (!result) {
    return 'error' as const;
  }

  return result.beenKilled;
};

export const getRunDataById = async (id: string): Promise<SafeRun | null> => {
  const [result] = await getDb()
    .select({
      hadKill: run.hadKill,
      name: run.name,
      whatYouDone: run.whatYouDone,
      whyBlood: run.whyBlood,
      whyKnife: run.whyKnife,
      publicId: run.publicId,
    })
    .from(run)
    .where(eq(run.publicId, id))
    .limit(1);

  return result ?? null;
};
