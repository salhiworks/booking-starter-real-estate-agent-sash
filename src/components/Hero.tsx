import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { isLong, sentences } from '../lib/lines';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

type PaneId = 'person' | 'wide' | 'street' | 'stair' | 'key';

/** What each pane is called on its button, and the width of its picture box (site.css: --bw) for `sizes`. */
const PANES: readonly { id: PaneId; label: string; sizes: string }[] = [
  { id: 'person', label: 'the window', sizes: '(min-width: 900px) and (min-aspect-ratio: 11/10) 29vw, (min-width: 700px) 60vw, 64vw' },
  { id: 'wide', label: 'the kitchen', sizes: '(min-width: 900px) and (min-aspect-ratio: 11/10) 50vw, 1px' },
  { id: 'street', label: 'the street', sizes: '(min-width: 900px) and (min-aspect-ratio: 11/10) 29vw, (min-width: 700px) 60vw, 49vw' },
  { id: 'stair', label: 'the stairs', sizes: '(min-width: 900px) and (min-aspect-ratio: 11/10) 29vw, (min-width: 700px) 60vw, 49vw' },
  { id: 'key', label: 'the key', sizes: '(min-width: 900px) and (min-aspect-ratio: 11/10) 29vw, 60vw' },
];

/**
 * First screen: one tall window that fills it. The glazing bars are the layout. Pressing (or pointing at) a
 * pane slides the bars so that it opens and its neighbours narrow. Only transforms move: every pane is as
 * large as it can ever be, and the next one lies over its edge (site.css, "The window").
 * The buttons are a second, invisible layer that takes the new layout at once, so nothing moves under the pointer.
 */
export function Hero({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const [open, setOpen] = useState<PaneId>('person');
  const [touched, setTouched] = useState(false);
  const timer = useRef(0);
  const frame = useRef<HTMLDivElement>(null);

  const show = (id: PaneId) => {
    window.clearTimeout(timer.current);
    setTouched(true);
    setOpen(id);
  };
  const point = (e: PointerEvent, id: PaneId) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(id), 90);
  };

  /** The next pane that this screen size shows (phones have fewer). */
  const next = () => {
    const shown = PANES.filter((p) => frame.current?.querySelector(`.press--${p.id}`)?.getClientRects().length);
    if (shown.length) show(shown[(shown.findIndex((p) => p.id === open) + 1) % shown.length].id);
  };

  const image = (id: PaneId): SiteImage | null => values[`hero.${id}`];
  const line = (id: PaneId): string => values[`hero.${id}Line`];
  const glass = (id: PaneId) => {
    const picture = image(id);
    const pane = PANES.find((p) => p.id === id)!;
    return (
      <div className={`glass glass--${id}`}>
        {picture && <Photo image={picture} sizes={pane.sizes} priority={id === 'person' || id === 'street'} />}
      </div>
    );
  };

  const title = values['hero.title'];
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="window" data-open={open} ref={frame}>
        <div className="window__head">
          <h1 id="hero-title" className={isLong(title, 46) ? 'is-long' : undefined}>
            {sentences(title).map((s, i) => (
              <span className="hero__line" key={i}>
                <Emphasis text={s} />{' '}
              </span>
            ))}
          </h1>
        </div>
        {glass('wide')}
        <div className="window__book">
          {values['hero.intro'] && <p>{values['hero.intro']}</p>}
          <a href="#book" onClick={bookLink(onBook)}>
            <span>{values['hero.cta']}</span>
            <Arrow />
          </a>
        </div>
        <div className="sash sash--a">
          {glass('person')}
          <div className="sash__lower">{glass('key')}</div>
        </div>
        <div className="sash sash--b">
          {glass('street')}
          <div className="sash__lower">{glass('stair')}</div>
        </div>
        <div className="window__press" role="group" aria-label="Look into the house">
          {PANES.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`press press--${p.id}`}
              aria-pressed={open === p.id}
              onClick={() => show(p.id)}
              onPointerEnter={(e) => point(e, p.id)}
              onPointerLeave={() => window.clearTimeout(timer.current)}
            >
              <span className="sr-only">Open {p.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="sill">
        <p aria-live={touched ? 'polite' : 'off'}>
          <span key={open}>{line(open)}</span>
        </p>
        <button type="button" onClick={next}>
          <span className="sill__word">Open another pane</span>
          <svg viewBox="0 0 34 26" aria-hidden="true" focusable="false">
            <path d="M.75.75h32.5v24.5H.75z" />
            <path className="sill__bar" d="M21 1v24M21 11h12" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 48 16" aria-hidden="true" focusable="false">
      <path d="M0 8h46M39 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
