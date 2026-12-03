import { describe, expect, test } from '@jest/globals';
import { opisatTochnost, rasschitatPokazateli, sredneeVremya, stoimostSmeny } from '../igra/raschety';

describe('Расчёт показателей', () => {
  const popytki = [
    { reaktsiya: 100, verno: true, smenaPravila: false },
    { reaktsiya: 300, verno: false, smenaPravila: true },
  ];

  test('среднее время реакции', () => expect(sredneeVremya(popytki)).toBe(200));
  test('разница средних', () => expect(stoimostSmeny(500, 300)).toBe(200));

  test('метрики и ошибка входят в итог', () => {
    expect(rasschitatPokazateli(popytki)).toEqual({
      srednyayaReaktsiya: 200,
      reaktsiyaPriSmene: 300,
      reaktsiyaBezSmeny: 100,
      tsenaSmeny: 200,
      gibkost: 85,
      oshibki: 1,
    });
  });

  test('пустая выборка и выборка без смены правила', () => {
    expect(sredneeVremya([])).toBe(0);
    expect(rasschitatPokazateli([]).reaktsiyaPriSmene).toBe(0);
    expect(rasschitatPokazateli(popytki.slice(0, 1))).toMatchObject({ tsenaSmeny: 0, gibkost: 100 });
  });

  test('точность округляется, а без ответов ещё не определена', () => {
    expect(opisatTochnost(3, 1)).toEqual({ vernykh: 2, protsent: 67 });
    expect(opisatTochnost(0, 0).protsent).toBeNull();
  });
});
