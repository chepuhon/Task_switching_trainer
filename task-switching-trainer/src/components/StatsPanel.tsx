type Props = {
  stats: {
    averageReaction: number;
    switchReaction: number;
    repeatReaction: number;
    switchCost: number;
    flexibilityIndex: number;
    errors: number;
  };
};

export const StatsPanel = ({ stats }: Props) => {
  return (
    <div className="stats-panel">
      <p>Средняя реакция: {stats.averageReaction} ms</p>
      <p>При смене правила: {stats.switchReaction} ms</p>
      <p>Без смены правила: {stats.repeatReaction} ms</p>
      <p>Switch Cost: {stats.switchCost} ms</p>
      <p>Ошибки: {stats.errors}</p>
      <p>Индекс гибкости: {stats.flexibilityIndex}</p>
    </div>
  );
};