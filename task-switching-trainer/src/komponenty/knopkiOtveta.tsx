import type { Otvet, Pravilo } from '../igra/model';

type Svoystva = { pravilo: Pravilo; otvetit: (otvet: Otvet) => void };

const varianty = {
  chetnost: [
    ['chetnoe', 'Чётное'],
    ['nechetnoe', 'Нечётное'],
  ],
  glasnost: [
    ['glasnaya', 'Гласная'],
    ['soglasnaya', 'Согласная'],
  ],
} satisfies Record<Pravilo, [Otvet, string][]>;

export function KnopkiOtveta({ pravilo, otvetit }: Svoystva) {
  return (
    <div className="otvety">
      {varianty[pravilo].map(([otvet, podpis]) => (
        <button key={otvet} onClick={() => otvetit(otvet)}>
          {podpis}
        </button>
      ))}
    </div>
  );
}
