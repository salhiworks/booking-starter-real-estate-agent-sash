import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** How the agent is paid, said once and large. No figures: the number is agreed in writing, never here. */
export function Paid({ values }: { values: SiteValues }) {
  return (
    <section id="paid" className="paid" aria-labelledby="paid-title">
      <h2 id="paid-title">
        <Emphasis text={values['paid.title']} />
      </h2>
      <p className="paid__sell">
        <Emphasis text={values['paid.sell']} />
      </p>
      {values['paid.buy'] && <p className="paid__buy">{values['paid.buy']}</p>}
    </section>
  );
}
