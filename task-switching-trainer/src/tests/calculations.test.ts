import {
  calcAverageReaction,
  calcSwitchCost,
} from '../utils/calculations';

describe('calculations', () => {
  test('average reaction calculation', () => {
    const result = calcAverageReaction([
      {
        reactionTime: 100,
        isCorrect: true,
        ruleChanged: false,
      },
      {
        reactionTime: 300,
        isCorrect: true,
        ruleChanged: true,
      },
    ]);

    expect(result).toBe(200);
  });

  test('switch cost calculation', () => {
    expect(calcSwitchCost(500, 300)).toBe(200);
  });
});
