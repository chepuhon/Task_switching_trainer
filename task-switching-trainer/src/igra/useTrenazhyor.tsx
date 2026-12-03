import { useLayoutEffect, useRef, useState } from 'react';
import { v4 as sozdatIdentifikator } from 'uuid';
import { ochistitIstoriyu, sokhranitSeans, zagruzitIstoriyu } from './khranilishche';
import type { Otvet, Popytka, Zadanie } from './model';
import { rasschitatPokazateli } from './raschety';
import { smenitPravilo, sozdatZadanie, vybratPravilo } from './zadaniya';

export const vsegoZadaniy = 20;
const shagSmeny = 4;

export function useTrenazhyor() {
  const [zadanie, zadatZadanie] = useState<Zadanie | null>(null);
  const [popytki, zadatPopytki] = useState<Popytka[]>([]);
  const [istoriya, zadatIstoriyu] = useState(zagruzitIstoriyu);
  const [oshibkaKhranilishcha, zadatOshibku] = useState('');
  const vremyaStarta = useRef<number | null>(null);

  useLayoutEffect(() => {
    vremyaStarta.current = zadanie ? performance.now() : null;
  }, [zadanie]);

  function nachatSeans() {
    if (zadanie) return;
    zadatPopytki([]);
    zadatZadanie(sozdatZadanie(vybratPravilo()));
  }

  function zavershitSeans(itog: Popytka[]) {
    vremyaStarta.current = null;
    zadatZadanie(null);
    if (!itog.length) return;
    const seans = {
      ...rasschitatPokazateli(itog),
      identifikator: sozdatIdentifikator(),
      data: new Date().toLocaleString(),
      popytki: itog,
    };
    try {
      zadatIstoriyu(sokhranitSeans(seans));
      zadatOshibku('');
    } catch {
      zadatOshibku('Не удалось сохранить результат в браузере.');
    }
  }

  function prinyatOtvet(otvet: Otvet) {
    if (!zadanie || vremyaStarta.current === null) return;
    const itog = [
      ...popytki,
      {
        reaktsiya: Math.round(performance.now() - vremyaStarta.current),
        verno: otvet === zadanie.vernyyOtvet,
        smenaPravila: zadanie.smenaPravila,
      },
    ];
    vremyaStarta.current = null;
    zadatPopytki(itog);
    if (itog.length === vsegoZadaniy) {
      zavershitSeans(itog);
      return;
    }
    const smena = itog.length % shagSmeny === 0;
    zadatZadanie(sozdatZadanie(smena ? smenitPravilo(zadanie.pravilo) : zadanie.pravilo, smena));
  }

  function udalitIstoriyu() {
    try {
      ochistitIstoriyu();
      zadatIstoriyu([]);
      zadatOshibku('');
    } catch {
      zadatOshibku('Не удалось очистить историю в браузере.');
    }
  }

  return {
    zadanie,
    popytki,
    istoriya,
    oshibkaKhranilishcha,
    pokazateli: rasschitatPokazateli(popytki),
    nachatSeans,
    prinyatOtvet,
    sbrositSeans: () => zavershitSeans(popytki),
    udalitIstoriyu,
  };
}
