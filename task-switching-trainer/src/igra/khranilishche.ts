import type { Popytka, Seans } from './model';

const klyuchIstorii = 'task-switching-history';

function prochitatSeans(zapis: unknown): Seans | undefined {
  if (!zapis || typeof zapis !== 'object') return;
  const {
    id,
    date,
    errors,
    averageReaction,
    switchReaction,
    repeatReaction,
    switchCost,
    flexibilityIndex,
    popytki,
  } = zapis as Record<string, unknown>;
  if (
    typeof id !== 'string' ||
    typeof date !== 'string' ||
    typeof errors !== 'number' ||
    typeof averageReaction !== 'number' ||
    typeof switchReaction !== 'number' ||
    typeof repeatReaction !== 'number' ||
    typeof switchCost !== 'number' ||
    typeof flexibilityIndex !== 'number'
  )
    return;

  return {
    identifikator: id,
    data: date,
    oshibki: errors,
    srednyayaReaktsiya: averageReaction,
    reaktsiyaPriSmene: switchReaction,
    reaktsiyaBezSmeny: repeatReaction,
    tsenaSmeny: switchCost,
    gibkost: flexibilityIndex,
    popytki: Array.isArray(popytki) && popytki.every(etoPopytka) ? popytki : undefined,
  };
}

function etoPopytka(zapis: unknown): zapis is Popytka {
  if (!zapis || typeof zapis !== 'object') return false;
  const { reaktsiya, verno, smenaPravila } = zapis as Record<string, unknown>;
  return typeof reaktsiya === 'number' && typeof verno === 'boolean' && typeof smenaPravila === 'boolean';
}

export function zagruzitIstoriyu(): Seans[] {
  try {
    const zapisi: unknown = JSON.parse(localStorage.getItem(klyuchIstorii) ?? '[]');
    return Array.isArray(zapisi) ? zapisi.map(prochitatSeans).filter((seans) => seans !== undefined) : [];
  } catch {
    return [];
  }
}

export function sokhranitSeans(seans: Seans): Seans[] {
  const istoriya = [seans, ...zagruzitIstoriyu()];
  const zapisi = istoriya.map((zapis) => ({
    id: zapis.identifikator,
    date: zapis.data,
    errors: zapis.oshibki,
    averageReaction: zapis.srednyayaReaktsiya,
    switchReaction: zapis.reaktsiyaPriSmene,
    repeatReaction: zapis.reaktsiyaBezSmeny,
    switchCost: zapis.tsenaSmeny,
    flexibilityIndex: zapis.gibkost,
    popytki: zapis.popytki,
  }));
  localStorage.setItem(klyuchIstorii, JSON.stringify(zapisi));
  return istoriya;
}

export function ochistitIstoriyu() {
  localStorage.removeItem(klyuchIstorii);
}
