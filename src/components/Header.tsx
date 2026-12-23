import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/** The top rail of the window: the name, the sections and Book, in olive timber. It stays at the top of the screen. */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { open, setOpen } = useHeader();
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  return (
    <header className={`site-header${open ? ' is-open' : ''}`}>
      <a className="wordmark" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="site-nav" aria-label="Sections">
        <ul role="list">
          {NAV.filter((item) => item.header !== false).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="menu-toggle__sash" aria-hidden="true" />
        <span className="menu-toggle__word">{open ? 'Close' : 'Menu'}</span>
      </button>
      <a
        className="site-header__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        <span>Book<span className="site-header__more"> a meeting</span></span>
      </a>
      <nav id="phone-menu" className="phone-menu" aria-label="Sections, menu" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
