export type RuleType = 'parity' | 'vowel';

export type TaskType = {
  symbol: string;
  correctAnswer: string;
};

export type AttemptResult = {
  reactionTime: number;
  isCorrect: boolean;
  ruleChanged: boolean;
};

export type SessionStats = {
  id: string;
  date: string;
  averageReaction: number;
  switchReaction: number;
  repeatReaction: number;
  switchCost: number;
  flexibilityIndex: number;
  errors: number;
};