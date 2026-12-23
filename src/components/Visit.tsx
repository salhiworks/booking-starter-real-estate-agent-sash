import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** Where the desk is: the street address as large as it goes, then the door, the hours and the ways to call. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  // "214 Bull Street, Savannah, GA": the first part is set large; the whole address follows with the phone and email.
  const street = business.status === 'ready' ? (business.data.contact.address ?? '').split(/[,\n]/)[0].trim() : '';
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {street && (
        <p className={`visit__street${street.length > 18 ? ' is-long' : ''}`} aria-hidden="true">
          {street}
        </p>
      )}
      <div className="visit__door">
        <h2 id="visit-title">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p>{values['visit.note']}</p>}
      </div>
      <div className="visit__hours">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
      <Contact business={business} />
    </section>
  );
}
