import { FC, useMemo } from 'react';

import { Interaction, Question } from '@/types';
import { Questions } from '../../interact/questions';

interface InteractionListProps {
  question: Question;
  questionTree: Questions;
  setQuestion: (question: Question) => void;
}

const InteractionsList: FC<InteractionListProps> = ({
  question,
  questionTree,
  setQuestion,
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
          onClick={() => {
            questionTree.dispatch(
              question.key,
              interaction.dispatch || [],
            );
            setQuestion(questionTree.getQuestion(interaction.ref)!);
          }}
          className="flex h-12 cursor-pointer items-center px-4 hover:underline"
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
