import { beforeEach, expect, test } from '@jest/globals';
import { ochistitIstoriyu, sokhranitSeans, zagruzitIstoriyu } from '../igra/khranilishche';

const klyuchIstorii = 'task-switching-history';
const starayaZapis = {
  id: 'staryy-seans',
  date: '25.05.2026',
  averageReaction: 200,
  switchReaction: 300,
  repeatReaction: 190,
  switchCost: 110,
  flexibilityIndex: 85,
  errors: 2,
};

beforeEach(() => localStorage.clear());

test('старые результаты читаются и сохраняются рядом с новыми', () => {
  localStorage.setItem(klyuchIstorii, JSON.stringify([starayaZapis]));
  const [seans] = zagruzitIstoriyu();
  expect(seans).toMatchObject({ identifikator: 'staryy-seans', srednyayaReaktsiya: 200, oshibki: 2 });
  expect(seans.popytki).toBeUndefined();
  const novyySeans = {
    ...seans,
    identifikator: 'novyy-seans',
    popytki: [{ reaktsiya: 200, verno: true, smenaPravila: false }],
  };
  sokhranitSeans(novyySeans);
  expect(zagruzitIstoriyu()).toEqual([novyySeans, seans]);
  expect(JSON.parse(localStorage.getItem(klyuchIstorii)!)[1]).toEqual(starayaZapis);
});

test('повреждённые записи пропускаются, историю можно очистить', () => {
  localStorage.setItem(klyuchIstorii, '{');
  expect(zagruzitIstoriyu()).toEqual([]);
  localStorage.setItem(klyuchIstorii, JSON.stringify([null, starayaZapis, {}]));
  expect(zagruzitIstoriyu()).toHaveLength(1);
  localStorage.setItem('chuzhoy-klyuch', 'znachenie');
  ochistitIstoriyu();
  expect(zagruzitIstoriyu()).toEqual([]);
  expect(localStorage.getItem('chuzhoy-klyuch')).toBe('znachenie');
});
