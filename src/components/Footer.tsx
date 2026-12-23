import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { sentences } from '../lib/lines';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The bottom rail. Keep: the business name, © year, Owner login and <Disclosure>. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  return (
    <footer className="site-footer">
      {values['footer.tagline'] && (
        <p className="site-footer__line">
          {sentences(values['footer.tagline']).map((line, i) => (
            <span key={i}>{line} </span>
          ))}
        </p>
      )}
      <nav aria-label="Footer">
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <a href="#book" onClick={bookLink(onBook)}>
              Book a meeting
            </a>
          </li>
        </ul>
      </nav>
      {values['footer.legal'] && <p className="site-footer__legal">{values['footer.legal']}</p>}
      <div className="site-footer__small">
        <p>
          © {YEAR} {name}
        </p>
        <a href="/admin/">Owner login</a>
        <Disclosure values={values} />
      </div>
    </footer>
  );
}
