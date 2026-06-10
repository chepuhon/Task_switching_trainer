import { useEffect, useMemo, useState } from 'react';
import { v4 as uuid } from 'uuid';

import {
  calcAverageReaction,
  calcFlexibilityIndex,
  calcRepeatReaction,
  calcSwitchCost,
  calcSwitchReaction,
} from '../utils/calculations';

import {
  generateRule,
  generateTask,
} from '../utils/gameHelpers';

import type {
  AttemptResult,
  RuleType,
  SessionStats,
  TaskType,
} from '../types/game';

import { saveSession } from '../utils/storage';

const TOTAL_ROUNDS = 20;

export const useGameLogic = () => {
  const [currentRule, setCurrentRule] = useState<RuleType>('parity');
  const [task, setTask] = useState<TaskType | null>(null);
  const [attempts, setAttempts] = useState<AttemptResult[]>([]);
  const [round, setRound] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errors, setErrors] = useState(0);
  const [lastRule, setLastRule] = useState<RuleType>('parity');

  const startRound = (rule: RuleType) => {
    const nextTask = generateTask(rule);

    setTask(nextTask);
    setStartedAt(Date.now());
  };

  const startSession = () => {
    const rule = generateRule();

    setCurrentRule(rule);
    setLastRule(rule);
    setAttempts([]);
    setErrors(0);
    setRound(1);
    setIsPlaying(true);

    startRound(rule);
  };

  const switchRule = () => {
    const nextRule = currentRule === 'parity'
      ? 'vowel'
      : 'parity';

    setLastRule(currentRule);
    setCurrentRule(nextRule);

    return nextRule;
  };

  const handleAnswer = (answer: string) => {
    if (!task || !isPlaying) return;

    const reactionTime = Date.now() - startedAt;
    const isCorrect = answer === task.correctAnswer;

    if (!isCorrect) {
      setErrors((prev) => prev + 1);
    }

    const ruleChanged = currentRule !== lastRule;

    const result: AttemptResult = {
      reactionTime,
      isCorrect,
      ruleChanged,
    };

    setAttempts((prev) => [...prev, result]);

    if (round >= TOTAL_ROUNDS) {
      endSession([...attempts, result]);
      return;
    }

    const shouldSwitch = round % 4 === 0;

    let nextRule = currentRule;

    if (shouldSwitch) {
      nextRule = switchRule();
    }

    setRound((prev) => prev + 1);

    startRound(nextRule);
  };

  const endSession = (allAttempts: AttemptResult[]) => {
    setIsPlaying(false);

    const averageReaction = calcAverageReaction(allAttempts);
    const switchReaction = calcSwitchReaction(allAttempts);
    const repeatReaction = calcRepeatReaction(allAttempts);
    const switchCost = calcSwitchCost(
      switchReaction,
      repeatReaction,
    );

    const flexibilityIndex = calcFlexibilityIndex(
      errors,
      switchCost,
    );

    const stats: SessionStats = {
      id: uuid(),
      date: new Date().toLocaleString(),
      averageReaction,
      switchReaction,
      repeatReaction,
      switchCost,
      flexibilityIndex,
      errors,
    };

    saveSession(stats);
  };

  const stats = useMemo(() => {
    const averageReaction = calcAverageReaction(attempts);
    const switchReaction = calcSwitchReaction(attempts);
    const repeatReaction = calcRepeatReaction(attempts);
    const switchCost = calcSwitchCost(
      switchReaction,
      repeatReaction,
    );

    return {
      averageReaction,
      switchReaction,
      repeatReaction,
      switchCost,
      flexibilityIndex: calcFlexibilityIndex(errors, switchCost),
      errors,
    };
  }, [attempts, errors]);

  return {
    currentRule,
    task,
    round,
    isPlaying,
    stats,
    startSession,
    handleAnswer,
  };
};