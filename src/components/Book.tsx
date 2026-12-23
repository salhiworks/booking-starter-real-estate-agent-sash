import { formatClockTime, formatDate } from '@profitstudio/booking-engine';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { WORDS } from '../content/words';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { ordered } from '../lib/services';
import { useNextTime } from '../lib/useNextTime';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Arrow } from './Hero';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/**
 * The desk, with one empty chair, and the next time that is really free beside it. Every Book button lands here
 * while online booking is off, so the id, #book-title and <BookingFallback> stay.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const open = ready && business.status === 'ready' ? business.data : null;
  const first = ready && services.status === 'ready' ? (ordered(services.data)[0] ?? null) : null;
  const next = useNextTime(open, first);
  const image = values['book.image'];
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      {image && <Photo image={image} sizes="(min-width: 900px) 100vw, 170vw" />}
      <div className="book__pane">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        {values['book.intro'] && <p>{values['book.intro']}</p>}
        {ready ? (
          <>
            <p className="book__next">
              {open && first && next ? (
                <>
                  The next free time is{' '}
                  <strong>
                    <span>{formatDate(next.date, open.locale, { weekday: 'long', month: 'long', day: 'numeric' })}, </span>
                    <span>{formatClockTime(next.slot.time, open.locale)}</span>
                  </strong>
                </>
              ) : (
                <strong>Pick a day that suits you</strong>
              )}
            </p>
            <a className="book__go" href="#book" onClick={bookLink(onBook)}>
              <span>Book a meeting</span>
              <Arrow />
            </a>
            <p className="book__last">
              {WORDS.steps.service.title}, then a day, then your name. {open && lastStep(open.policies.autoConfirm).text}
            </p>
          </>
        ) : (
          <BookingFallback business={business} services={services} onRetry={onRetry} />
        )}
      </div>
    </section>
  );
}
