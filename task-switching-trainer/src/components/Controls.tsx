type Props = {
  onStart: () => void;
};

export const Controls = ({ onStart }: Props) => {
  return (
    <div className="controls">
      <button onClick={onStart}>
        Старт
      </button>
    </div>
  );
};