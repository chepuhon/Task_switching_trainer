export type Pravilo = 'chetnost' | 'glasnost';
export type Otvet = 'chetnoe' | 'nechetnoe' | 'glasnaya' | 'soglasnaya';

export type Zadanie = {
  pravilo: Pravilo;
  simvol: string;
  vernyyOtvet: Otvet;
  smenaPravila: boolean;
};

export type Popytka = {
  reaktsiya: number;
  verno: boolean;
  smenaPravila: boolean;
};

export type Pokazateli = {
  srednyayaReaktsiya: number;
  reaktsiyaPriSmene: number;
  reaktsiyaBezSmeny: number;
  tsenaSmeny: number;
  gibkost: number;
  oshibki: number;
};

export type Seans = Pokazateli & {
  identifikator: string;
  data: string;
  popytki?: Popytka[];
};
