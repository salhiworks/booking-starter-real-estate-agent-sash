import { useId, useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groupOf, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Arrow } from './Hero';

type Side = 'sell' | 'buy';

/**
 * Selling or buying: the two halves of one sash window. The buying half hangs below; pressing its rail slides it
 * up over the selling half, and pressing the selling rail lets it down again. Both words can always be read.
 */
export function Sides({ values, services, business, onBook }: { values: SiteValues; services: Resource<Service[]>; business: Business | null; onBook: StartBooking }) {
  const [side, setSide] = useState<Side>('sell');
  const id = useId();
  const list = services.status === 'ready' ? services.data : [];
  const locale = business?.locale ?? 'en-US';

  const half = (which: Side) => {
    const on = side === which;
    // The named meeting; if it was renamed, the first of this side's meetings; if there is none, a plain Book link.
    const service = serviceFor(list, values[`${which}.service`]) ?? list.find((s) => groupOf(s) === which);
    return (
      <div className={`half half--${which}`}>
        <h3>
          <button type="button" aria-expanded={on} aria-controls={`${id}-${which}`} onClick={() => setSide(on ? (which === 'sell' ? 'buy' : 'sell') : which)}>
            <span>{values[`${which}.label`]}</span>
            <svg viewBox="0 0 16 40" aria-hidden="true" focusable="false">
              <path d="M8 1v37M1.5 32 8 38.5 14.5 32" />
            </svg>
          </button>
        </h3>
        <div className="half__pane" id={`${id}-${which}`} inert={!on}>
          <ul role="list" className="half__questions">
            {values[`${which}.questions`].map((q, i) => (
              <li key={i}>{q.text}</li>
            ))}
          </ul>
          <div className="half__what">
            <p>{values[`${which}.text`]}</p>
            {service ? (
              <a className="half__book" href="#book" onClick={bookLink(onBook, service.id)}>
                <span>
                  Book {service.name}
                  <small>
                    <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, locale).toLowerCase()}
                  </small>
                </span>
                <Arrow />
              </a>
            ) : (
              services.status !== 'loading' && (
                <a className="half__book" href="#book" onClick={bookLink(onBook)}>
                  <span>Book a meeting</span>
                  <Arrow />
                </a>
              )
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="sides" className="sides" aria-labelledby="sides-title">
      <h2 id="sides-title" className="display">
        <Emphasis text={values['sides.title']} />
      </h2>
      <div className="sides__window" data-side={side}>
        {half('sell')}
        {half('buy')}
      </div>
    </section>
  );
}
