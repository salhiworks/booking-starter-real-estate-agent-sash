import type { CSSProperties } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceLabel, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { House, HOUSE_HEIGHT, UNITS } from './House';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

interface Lot {
  service: Service;
  minutes: number;
  /** The kind of house: by position, so neighbours never look alike. */
  variant: number;
  /** Written on the pavement where a group starts. */
  group: string;
}

/** A house needs at least a door and a window; nobody needs a palace. */
const width = (minutes: number) => Math.min(Math.max(minutes, 30), 110);
/** The longest street on one line, in minutes. A longer list starts another street. */
const STREET = 330;

function streets(services: readonly Service[]): Lot[][] {
  const lots = groups(services).flatMap((g) => g.services.map((service, i): Omit<Lot, 'variant'> => ({ service, minutes: width(service.durationMinutes), group: i === 0 ? g.label : '' })));
  const out: Lot[][] = [[]];
  let length = 0;
  lots.forEach((lot, i) => {
    if (length + lot.minutes > STREET && length > 0) {
      out.push([]);
      length = 0;
    }
    length += lot.minutes;
    out[out.length - 1].push({ ...lot, variant: i % 5 });
  });
  return out;
}

/**
 * The meetings as a street. Each one is a house, and its width is the meeting's length: both come from the engine,
 * so a changed length rebuilds the house. Never write a price or a length here.
 */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="services__head">
        <h2 id="services-title" className="display">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn't load the meetings just now.</p>
        </Notice>
      )}
      {services.status === 'ready' &&
        streets(services.data).map((lots, i) => {
          const sum = lots.reduce((n, l) => n + l.minutes, 0);
          return (
            <ul role="list" className="street" key={i} style={{ '--sum': Math.max(sum, 200), '--tall': HOUSE_HEIGHT / UNITS } as CSSProperties}>
              {lots.map(({ service: s, minutes, variant, group }) => {
                const text = splitDescription(s.description);
                return (
                  <li key={s.id} className="lot" style={{ '--min': minutes } as CSSProperties}>
                    <House minutes={minutes} variant={variant} />
                    <p className="lot__street">{group}</p>
                    <div className="lot__name">
                      <h3>{s.name}</h3>
                      <p>
                        <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>, {priceLabel(s, locale).toLowerCase()}
                      </p>
                    </div>
                    <div className="lot__text">
                      <p>{text.lead}</p>
                      {text.goodFor && <p className="lot__for">Good for {text.goodFor[0].toLowerCase() + text.goodFor.slice(1)}.</p>}
                      <a href="#book" onClick={bookLink(onBook, s.id)}>
                        Book<span className="sr-only"> {s.name}</span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          );
        })}
    </section>
  );
}
