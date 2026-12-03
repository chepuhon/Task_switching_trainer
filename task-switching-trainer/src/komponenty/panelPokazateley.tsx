import { opisatTochnost } from '../igra/raschety';
import type { Pokazateli } from '../igra/model';

type Svoystva = { pokazateli: Pokazateli; kolichestvo: number };

export function PanelPokazateley({ pokazateli, kolichestvo }: Svoystva) {
  const { srednyayaReaktsiya, reaktsiyaPriSmene, reaktsiyaBezSmeny, tsenaSmeny, oshibki, gibkost } =
    pokazateli;
  const { vernykh, protsent } = opisatTochnost(kolichestvo, oshibki);
  return (
    <section className="pokazateli" aria-label="Текущая статистика">
      <p>Средняя реакция: {srednyayaReaktsiya} мс</p>
      <p>При смене правила: {reaktsiyaPriSmene} мс</p>
      <p>Без смены правила: {reaktsiyaBezSmeny} мс</p>
      <p>Стоимость переключения: {tsenaSmeny} мс</p>
      <p>
        Правильные ответы: {vernykh} из {kolichestvo}
      </p>
      <p>Точность: {protsent === null ? '—' : protsent + ' %'}</p>
      <p>Ошибки: {oshibki}</p>
      <p>Индекс гибкости: {gibkost}</p>
    </section>
  );
}
