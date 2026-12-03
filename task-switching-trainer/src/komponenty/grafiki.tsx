import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Seans } from '../igra/model';

type Svoystva = { istoriya: Seans[] };

const linii = [
  { pole: 'srednyayaReaktsiya', nazvanie: 'Средняя реакция', tsvet: '#1d4ed8' },
  { pole: 'reaktsiyaPriSmene', nazvanie: 'При смене', tsvet: '#a21caf' },
  { pole: 'reaktsiyaBezSmeny', nazvanie: 'Без смены', tsvet: '#047857' },
] as const;

export default function Grafiki({ istoriya }: Svoystva) {
  if (!istoriya.length) return null;
  const popytki = istoriya[0].popytki?.map((popytka, indeks) => ({
    nomer: indeks + 1,
    reaktsiya: popytka.reaktsiya,
  }));
  return (
    <section className="grafiki" aria-labelledby="zagolovok-analitiki">
      <h2 id="zagolovok-analitiki">Аналитика</h2>
      {popytki?.length ? (
        <div className="grafik">
          <h3>Реакция по попыткам последней тренировки</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={popytki}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nomer" />
              <YAxis unit=" мс" />
              <Tooltip labelFormatter={(nomer) => `Попытка ${nomer}`} />
              <Line dataKey="reaktsiya" name="Время реакции" stroke="#1d4ed8" unit=" мс" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : null}
      <div className="grafik">
        <h3>Сравнение времени реакции по тренировкам</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={[...istoriya].reverse()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="data" />
            <YAxis unit=" мс" />
            <Tooltip />
            <Legend />
            {linii.map(({ pole, nazvanie, tsvet }) => (
              <Line key={pole} dataKey={pole} name={nazvanie} stroke={tsvet} unit=" мс" />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
