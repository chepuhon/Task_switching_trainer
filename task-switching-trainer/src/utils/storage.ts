import type { SessionStats } from '../types/game';

const STORAGE_KEY = 'task-switching-history';

export const saveSession = (session: SessionStats) => {
  const current = loadHistory();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([session, ...current]),
  );
};

export const loadHistory = (): SessionStats[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  return JSON.parse(data);
};

export const clearHistory = () => {
  localStorage.removeItem(STORAGE_KEY);
};