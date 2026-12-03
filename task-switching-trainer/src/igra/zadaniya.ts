import type { Otvet, Pravilo, Zadanie } from './model';

const glasnye = 'AEIOU';
const bukvy = glasnye + 'BCDFG';
const tsifry = '123456789';
const sluchaynyySimvol = (nabor: string) => nabor[Math.floor(Math.random() * nabor.length)];

export const vybratPravilo = (): Pravilo => (Math.random() > 0.5 ? 'chetnost' : 'glasnost');
export const smenitPravilo = (pravilo: Pravilo): Pravilo =>
  pravilo === 'chetnost' ? 'glasnost' : 'chetnost';

export function sozdatZadanie(pravilo: Pravilo, smenaPravila = false): Zadanie {
  const simvol = sluchaynyySimvol(pravilo === 'chetnost' ? tsifry : bukvy);
  let vernyyOtvet: Otvet;
  if (pravilo === 'chetnost') vernyyOtvet = Number(simvol) % 2 === 0 ? 'chetnoe' : 'nechetnoe';
  else vernyyOtvet = glasnye.includes(simvol) ? 'glasnaya' : 'soglasnaya';
  return { pravilo, simvol, vernyyOtvet, smenaPravila };
}
