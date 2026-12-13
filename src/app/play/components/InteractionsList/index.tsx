import { FC, useMemo } from 'react';

import { Interaction, Question } from '@/types';
import { Questions } from '../../interact/questions';

interface InteractionListProps {
  question: Question;
  questionTree: Questions;
  setQuestion: (question: Question) => void;
  /** Disables every choice, e.g. while the answer on screen is still blank. */
  locked?: boolean;
}

const InteractionsList: FC<InteractionListProps> = ({
  question,
  questionTree,
  setQuestion,
  locked = false,
}) => {
  const filteredInteractions = useMemo(() => {
    const interactions = question.interactions;

    const filtered: Interaction[] = interactions.filter(
      (interaction: Interaction) => {
        return questionTree.areRequirementsMet(
          question.key,
          interaction.requires || [],
        );
      },
    );

    return filtered;
  }, [question, questionTree]);

  return (
    <div className="w-full">
      {filteredInteractions.map((interaction) => (
        <div
          key={interaction.description}
          aria-disabled={locked}
          onClick={() => {
            if (locked) return;
            questionTree.dispatch(question.key, interaction.dispatch || []);
            setQuestion(questionTree.getQuestion(interaction.ref)!);
          }}
          className={
            locked
              ? 'flex h-12 cursor-not-allowed items-center px-4 opacity-40'
              : 'flex h-12 cursor-pointer items-center px-4 hover:underline'
          }
        >
          <span>
            ~ {`[${interaction.type}]`} {interaction.description}
          </span>
        </div>
      ))}
    </div>
  );
};

export default InteractionsList;
