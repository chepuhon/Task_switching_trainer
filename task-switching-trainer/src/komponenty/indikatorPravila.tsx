import clsx from 'clsx';
import type { Pravilo } from '../igra/model';

type Svoystva = { pravilo: Pravilo };

export function IndikatorPravila({ pravilo }: Svoystva) {
  return (
    <p className={clsx('indikator', pravilo)} role="status">
      {pravilo === 'chetnost' ? 'Чётное / Нечётное' : 'Гласная / Согласная'}
    </p>
  );
}
