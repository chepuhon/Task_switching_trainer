import type { RuleType } from '../types/game';

type Props = {
  rule: RuleType;
};

export const RuleIndicator = ({ rule }: Props) => {
  return (
    <div className="rule-indicator">
      {
        rule === 'parity'
          ? 'Чётное / Нечётное'
          : 'Гласная / Согласная'
      }
    </div>
  );
};