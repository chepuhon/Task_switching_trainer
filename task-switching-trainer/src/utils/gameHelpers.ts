import type { RuleType, TaskType } from '../types/game';

const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const letters = ['A', 'E', 'I', 'O', 'U', 'B', 'C', 'D', 'F', 'G'];

export const generateRule = (): RuleType => {
  return Math.random() > 0.5 ? 'parity' : 'vowel';
};

export const generateTask = (rule: RuleType): TaskType => {
  if (rule === 'parity') {
    const symbol = numbers[Math.floor(Math.random() * numbers.length)];

    return {
      symbol,
      correctAnswer: Number(symbol) % 2 === 0 ? 'even' : 'odd',
    };
  }

  const symbol = letters[Math.floor(Math.random() * letters.length)];

  return {
    symbol,
    correctAnswer: ['A', 'E', 'I', 'O', 'U'].includes(symbol)
      ? 'vowel'
      : 'consonant',
  };
};