import type { Pokazateli, Popytka } from './model';

export function sredneeVremya(popytki: Popytka[]) {
  const summa = popytki.reduce((itogo, popytka) => itogo + popytka.reaktsiya, 0);
  return popytki.length ? Math.round(summa / popytki.length) : 0;
}

export const stoimostSmeny = (priSmene: number, bezSmeny: number) => priSmene - bezSmeny;
export const indeksGibkosti = (oshibki: number, tsenaSmeny: number) =>
  Math.max(0, Math.round(100 - oshibki * 5 - tsenaSmeny / 20));

export function rasschitatPokazateli(popytki: Popytka[]): Pokazateli {
  const soSmenoy = popytki.filter((popytka) => popytka.smenaPravila);
  const bezSmeny = popytki.filter((popytka) => !popytka.smenaPravila);
  const reaktsiyaPriSmene = sredneeVremya(soSmenoy);
  const reaktsiyaBezSmeny = sredneeVremya(bezSmeny);
  const tsenaSmeny =
    soSmenoy.length && bezSmeny.length ? stoimostSmeny(reaktsiyaPriSmene, reaktsiyaBezSmeny) : 0;
  const oshibki = popytki.filter((popytka) => !popytka.verno).length;
  return {
    srednyayaReaktsiya: sredneeVremya(popytki),
    reaktsiyaPriSmene,
    reaktsiyaBezSmeny,
    tsenaSmeny,
    gibkost: indeksGibkosti(oshibki, tsenaSmeny),
    oshibki,
  };
}

export function opisatTochnost(kolichestvo: number, oshibki: number) {
  const vernykh = kolichestvo - oshibki;
  return { vernykh, protsent: kolichestvo ? Math.round((100 * vernykh) / kolichestvo) : null };
}
