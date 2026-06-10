type Props = {
  symbol: string;
};

export const TaskArea = ({ symbol }: Props) => {
  return (
    <div className="task-area">
      <h1>{symbol}</h1>
    </div>
  );
};