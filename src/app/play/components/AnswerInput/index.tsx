import { Question } from '@/types';
import { FC } from 'react';
import { ANSWER_LIMITS, isAnswerField } from '@/lib/answers';
import { InputState } from '../PlayBox';

type Props = {
  question: Question;
  input: InputState;
  setInput: (newInput: InputState) => void;
};

export const AnswerInput: FC<Props> = ({ input, question, setInput }) => {
  if (!question.input) return null;

  const { name } = question.input;
  const limit = isAnswerField(name) ? ANSWER_LIMITS[name] : undefined;
  const length = input[name]?.length ?? 0;

  return (
    <div className="relative border-b-2 border-green-500">
      <input
        className="h-14 w-full bg-zinc-950 px-4 pr-24 placeholder:text-green-500 focus:bg-zinc-950"
        value={input[name]}
        name={name}
        maxLength={limit}
        onChange={(e) =>
          setInput({
            ...input,
            [name]: e.target.value,
          })
        }
        placeholder="your answer here..."
        type="text"
      />
      {limit && length > limit * 0.8 && (
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm opacity-70">
          {length}/{limit}
        </span>
      )}
    </div>
  );
};
