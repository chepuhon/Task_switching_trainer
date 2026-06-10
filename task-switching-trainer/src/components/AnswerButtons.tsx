import clsx from 'clsx';

type Props = {
  rule: 'parity' | 'vowel';
  onAnswer: (value: string) => void;
};

export const AnswerButtons = ({ rule, onAnswer }: Props) => {
  return (
    <div className="answers">
      {
        rule === 'parity' ? (
          <>
            <button
              className={clsx('answer-btn')}
              onClick={() => onAnswer('even')}
            >
              Чётное
            </button>

            <button
              className={clsx('answer-btn')}
              onClick={() => onAnswer('odd')}
            >
              Нечётное
            </button>
          </>
        ) : (
          <>
            <button
              className={clsx('answer-btn')}
              onClick={() => onAnswer('vowel')}
            >
              Гласная
            </button>

            <button
              className={clsx('answer-btn')}
              onClick={() => onAnswer('consonant')}
            >
              Согласная
            </button>
          </>
        )
      }
    </div>
  );
};