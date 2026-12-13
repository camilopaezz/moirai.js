'use server';

import { createRun } from '@/db/actions/runs';
import { parseSubmission } from '@/lib/answers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Server actions are public endpoints: don't trust the shape the client sends.
export const submitData = async (data: unknown) => {
  const submission = parseSubmission(data);

  if (!submission) {
    throw new Error('Invalid submission');
  }

  const { publicId } = await createRun(submission);

  revalidatePath('/play');
  revalidatePath(`/fate/${publicId}`);

  return redirect(`/play/${publicId}`);
};
