type Svoystva = { idyotIgra: boolean; nachat: () => void; sbrosit: () => void };

export function Upravlenie({ idyotIgra, nachat, sbrosit }: Svoystva) {
  return (
    <div className="upravlenie">
      <button onClick={nachat} disabled={idyotIgra}>
        Старт
      </button>
      <button onClick={sbrosit} disabled={!idyotIgra}>
        Сброс
      </button>
    </div>
  );
}
