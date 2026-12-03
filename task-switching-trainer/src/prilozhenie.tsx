import { lazy, Suspense } from 'react';
import { useTrenazhyor, vsegoZadaniy } from './igra/useTrenazhyor';
import { IndikatorPravila } from './komponenty/indikatorPravila';
import { KnopkiOtveta } from './komponenty/knopkiOtveta';
import { OblastZadaniya } from './komponenty/oblastZadaniya';
import { PanelPokazateley } from './komponenty/panelPokazateley';
import { TablitsaIstorii } from './komponenty/tablitsaIstorii';
import { Upravlenie } from './komponenty/upravlenie';

const Grafiki = lazy(() => import('./komponenty/grafiki'));

export function Prilozhenie() {
  const igra = useTrenazhyor();
  return (
    <main className="prilozhenie">
      <h1>Task Switching Trainer</h1>
      <Upravlenie idyotIgra={Boolean(igra.zadanie)} nachat={igra.nachatSeans} sbrosit={igra.sbrositSeans} />
      {igra.zadanie ? (
        <section aria-label="Тренировка">
          <p>
            Задание {igra.popytki.length + 1} из {vsegoZadaniy}
          </p>
          <IndikatorPravila pravilo={igra.zadanie.pravilo} />
          <OblastZadaniya simvol={igra.zadanie.simvol} />
          <KnopkiOtveta pravilo={igra.zadanie.pravilo} otvetit={igra.prinyatOtvet} />
        </section>
      ) : null}
      <PanelPokazateley pokazateli={igra.pokazateli} kolichestvo={igra.popytki.length} />
      {igra.oshibkaKhranilishcha && <p role="alert">{igra.oshibkaKhranilishcha}</p>}
      {igra.istoriya.length > 0 && (
        <Suspense fallback={<p role="status">Загрузка графиков…</p>}>
          <Grafiki istoriya={igra.istoriya} />
        </Suspense>
      )}
      <TablitsaIstorii istoriya={igra.istoriya} ochistit={igra.udalitIstoriyu} />
    </main>
  );
}
