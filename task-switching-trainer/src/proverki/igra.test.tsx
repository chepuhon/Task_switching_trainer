import { afterEach, beforeEach, expect, jest, test } from '@jest/globals';
import { act, renderHook } from '@testing-library/react';
import { useTrenazhyor } from '../igra/useTrenazhyor';

beforeEach(() => {
  localStorage.clear();
  jest.spyOn(Math, 'random').mockReturnValue(0.9);
});
afterEach(() => {
  jest.restoreAllMocks();
});

test('20 ответов, ровно четыре смены и сохранение последней ошибки', () => {
  let vremya = 0;
  jest.spyOn(performance, 'now').mockImplementation(() => vremya);
  const khuk = renderHook(useTrenazhyor);
  const tekushchaya = () => khuk.result.current;
  expect(tekushchaya().zadanie).toBeNull();
  act(tekushchaya().nachatSeans);
  expect(tekushchaya().zadanie?.pravilo).toBe('chetnost');

  for (let nomer = 1; nomer <= 20; nomer++) {
    const zadanie = tekushchaya().zadanie!;
    vremya += zadanie.smenaPravila ? 300 : 100;
    const otvet = nomer === 20 ? 'chetnoe' : zadanie.vernyyOtvet;
    act(() => tekushchaya().prinyatOtvet(otvet));
  }

  expect(tekushchaya().zadanie).toBeNull();
  const [seans] = tekushchaya().istoriya;
  expect(seans.popytki?.flatMap((popytka, indeks) => (popytka.smenaPravila ? [indeks + 1] : []))).toEqual([
    5, 9, 13, 17,
  ]);
  expect(seans).toMatchObject({
    srednyayaReaktsiya: 140,
    reaktsiyaPriSmene: 300,
    reaktsiyaBezSmeny: 100,
    tsenaSmeny: 200,
    gibkost: 85,
    oshibki: 1,
  });
  expect(renderHook(useTrenazhyor).result.current.istoriya).toEqual([seans]);
});

test('сброс без ответов, завершение частичной тренировки и чистый старт', () => {
  const { result } = renderHook(useTrenazhyor);
  act(result.current.nachatSeans);
  act(result.current.sbrositSeans);
  expect(result.current.istoriya).toHaveLength(0);

  act(result.current.nachatSeans);
  act(() => result.current.prinyatOtvet('chetnoe'));
  act(result.current.sbrositSeans);
  expect(result.current.istoriya[0].popytki).toHaveLength(1);
  act(result.current.nachatSeans);
  expect(result.current.popytki).toEqual([]);
  expect(result.current.pokazateli.oshibki).toBe(0);
});
