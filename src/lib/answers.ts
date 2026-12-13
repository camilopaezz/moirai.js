// Rules for the answers a player gives the farmer. Shared by the inputs (to
// stop the player early) and the server action (which can be called directly,
// so it re-checks everything). Limits match the varchar sizes in db/schema.ts.

export const ANSWER_LIMITS = {
  whyBlood: 1024,
  whyKnife: 1024,
  whatYouDone: 1024,
  name: 50,
} as const;

export type AnswerField = keyof typeof ANSWER_LIMITS;
export type Answers = Record<AnswerField, string>;

const FIELDS = Object.keys(ANSWER_LIMITS) as AnswerField[];

export const isAnswerField = (name: string): name is AnswerField =>
  name in ANSWER_LIMITS;

/** True when the answer can be submitted: not blank and within its limit. */
export const isValidAnswer = (field: AnswerField, value: unknown) =>
  typeof value === 'string' &&
  value.trim().length > 0 &&
  value.trim().length <= ANSWER_LIMITS[field];

/**
 * Checks untrusted submit data. Returns the trimmed answers and verdict, or
 * null if anything is missing, blank, too long or the wrong type.
 */
export const parseSubmission = (
  data: unknown,
): (Answers & { hadKill: boolean }) | null => {
  if (typeof data !== 'object' || data === null) return null;
  const record = data as Record<string, unknown>;

  if (typeof record.hadKill !== 'boolean') return null;
  if (!FIELDS.every((field) => isValidAnswer(field, record[field]))) {
    return null;
  }

  return {
    whyBlood: (record.whyBlood as string).trim(),
    whyKnife: (record.whyKnife as string).trim(),
    whatYouDone: (record.whatYouDone as string).trim(),
    name: (record.name as string).trim(),
    hadKill: record.hadKill,
  };
};
