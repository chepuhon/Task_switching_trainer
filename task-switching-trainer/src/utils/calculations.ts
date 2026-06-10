import type { AttemptResult } from '../types/game';

export const calcAverageReaction = (attempts: AttemptResult[]) => {
  if (!attempts.length) return 0;

  const total = attempts.reduce((acc, item) => {
    return acc + item.reactionTime;
  }, 0);

  return Math.round(total / attempts.length);
};

export const calcSwitchReaction = (attempts: AttemptResult[]) => {
  const filtered = attempts.filter((a) => a.ruleChanged);

  if (!filtered.length) return 0;

  const total = filtered.reduce((acc, item) => {
    return acc + item.reactionTime;
  }, 0);

  return Math.round(total / filtered.length);
};

export const calcRepeatReaction = (attempts: AttemptResult[]) => {
  const filtered = attempts.filter((a) => !a.ruleChanged);

  if (!filtered.length) return 0;
  const total = filtered.reduce((acc, item) => {
    return acc + item.reactionTime;
  }, 0);

  return Math.round(total / filtered.length);
};

export const calcSwitchCost = (
  switchReaction: number,
  repeatReaction: number,
) => {
  return switchReaction - repeatReaction;
};

export const calcFlexibilityIndex = (
  errors: number,
  switchCost: number,
) => {
  const result = 100 - errors * 5 - switchCost / 20;

  return Math.max(0, Math.round(result));
};