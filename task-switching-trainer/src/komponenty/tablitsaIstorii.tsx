import { opisatTochnost } from '../igra/raschety';
import type { Seans } from '../igra/model';

type Svoystva = { istoriya: Seans[]; ochistit: () => void };

export function TablitsaIstorii({ istoriya, ochistit }: Svoystva) {
  return (
    <section className="istoriya" aria-labelledby="zagolovok-istorii">
      <h2 id="zagolovok-istorii">История тренировок</h2>
      {istoriya.length ? (
        <>
          <div className="prokrutka">
            <table aria-labelledby="zagolovok-istorii">
              <thead>
                <tr>
                  {['Дата', 'Средняя реакция, мс', 'Ошибки', 'Точность', 'Гибкость'].map((podpis) => (
                    <th scope="col" key={podpis}>
                      {podpis}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {istoriya.map((seans) => {
                  const { protsent } = opisatTochnost(seans.popytki?.length ?? 0, seans.oshibki);
                  return (
                    <tr key={seans.identifikator}>
                      <td>{seans.data}</td>
                      <td>{seans.srednyayaReaktsiya}</td>
                      <td>{seans.oshibki}</td>
                      <td>{protsent === null ? '—' : protsent + ' %'}</td>
                      <td>{seans.gibkost}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button onClick={ochistit}>Очистить историю</button>
        </>
      ) : (
        <p>Нет завершённых тренировок.</p>
      )}
    </section>
  );
}
