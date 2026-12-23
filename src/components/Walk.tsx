import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import type { SiteImage } from '@profitstudio/booking-engine';
import { ROOMS, SPINE } from '../content/plan';
import type { RoomId } from '../content/plan';
import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Arrow } from './Hero';
import { Photo } from './Photo';

/** What stands in each room, in thin lines. */
const THINGS: Record<RoomId, ReactNode> = {
  steps: <path d="M40 496h320M150 496v74M250 496v74M150 514h100M150 532h100M150 550h100M150 570h100M44 476v14M112 476v14M288 476v14M356 476v14" />,
  hall: <path d="M158 262h28M158 274h28M158 286h28M158 298h28M158 310h28M158 322h28M158 334h28M158 346h28M186 262v84M172 340v-68M167 279l5-7 5 7M232 370h10v52h-10z" />,
  front: <path d="M20 316h16v56H20M36 326v36M66 352l24-10 10 24-24 10zM62 354l-4 26 12 4M52 240h30v22H52z" />,
  bedroom: <path d="M308 262h66v92h-66zM308 262v92M316 270h20v34h-20zM316 312h20v34h-20zM344 262v92M350 372h20v18h-20z" />,
  kitchen: <path d="M20 118h92v22H20M44 122h38v14H44zM282 142h64v36h-64zM300 128a10 10 0 0 1 20 0zM300 192a10 10 0 0 0 20 0zM350 160a10 10 0 0 1 12-9v18a10 10 0 0 1-12-9z" />,
  garden: <path d="M20 112V8h360v104M324 40a26 24 0 1 1-52 0 26 24 0 1 1 52 0M298 40l-10-9M298 40l13-7M298 40l2 14M112 30h40v28h-40zM100 36v16M164 36v16M196 104h24M194 88h28M194 72h28M194 56h28" />,
};
/** The walls, thick, with gaps at the doors; then the windows, a thin line across each gap. */
const WALLS = 'M20 112H178M238 112H380V216M20 112V216M20 216H178M238 216H380V470M20 216V470H60M88 470H100M128 470H178M238 470H272M300 470H312M340 470H380M152 216V276M152 316V470M248 216V276M248 316V470';
const WINDOWS = 'M60 467h28M60 473h28M100 467h28M100 473h28M272 467h28M272 473h28M312 467h28M312 473h28';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const place = (x: number, y: number, deg: number) => `translate(${x}px, ${y}px) rotate(${deg}deg)`;

/**
 * The walk: press a room and somebody walks there, along the hall, and looks at one thing. The picture comes up
 * from below like a raised sash. Rooms are plain buttons over the drawing; "Next room" walks the house in order.
 */
export function Walk({ values }: { values: SiteValues }) {
  const [at, setAt] = useState(0);
  const [from, setFrom] = useState<number | null>(null);
  const walker = useRef<SVGGElement>(null);
  // The other rooms' pictures are fetched once the plan is on screen, not when the page opens.
  const plan = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const room = ROOMS[at];

  const go = (index: number) => {
    if (index === at) return;
    setFrom(at);
    setAt(index);
  };

  useEffect(() => {
    if (!plan.current || seen) return;
    const eye = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setSeen(true));
    eye.observe(plan.current);
    return () => eye.disconnect();
  }, [seen]);

  useEffect(() => {
    const el = walker.current;
    if (!el || from === null || still()) return;
    const [ax, ay, ad] = ROOMS[from].stand;
    const [bx, by, bd] = ROOMS[at].stand;
    const route: [number, number][] = [[ax, ay], [SPINE, ay], [SPINE, by], [bx, by]];
    const legs = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1]));
    const total = legs.reduce((a, b) => a + b, 0) || 1;
    // The shorter way round, so nobody spins.
    const turn = ((((bd - ad) % 360) + 540) % 360) - 180;
    let walked = 0;
    const frames = route.map(([x, y], i) => {
      if (i) walked += legs[i - 1];
      return { transform: place(x, y, bd - turn * (1 - walked / total)), offset: walked / total };
    });
    const walk = el.animate(frames, { duration: Math.min(1400, 450 + total * 2.4), easing: 'cubic-bezier(.45,.05,.3,1)' });
    return () => walk.cancel();
  }, [at, from]);

  return (
    <section id="walk" className="walk" aria-labelledby="walk-title">
      <div className="walk__view">
        {ROOMS.map((r, i) => {
          const image: SiteImage | null = values[`walk.${r.id}Image`];
          if (!image || (i !== at && !seen)) return null;
          return (
            <div key={r.id} className="walk__photo" data-state={i === at ? (from === null ? 'first' : 'in') : i === from ? 'under' : 'off'} aria-hidden={i !== at}>
              <Photo image={image} sizes="(min-width: 1000px) 52vw, 100vw" />
            </div>
          );
        })}
      </div>
      <div className="walk__text">
        <h2 id="walk-title" className="display">
          <Emphasis text={values['walk.title']} />
        </h2>
        {values['walk.intro'] && <p>{values['walk.intro']}</p>}
      </div>
      <div className="walk__note">
        <div aria-live={from === null ? 'off' : 'polite'}>
          <h3>{room.name}</h3>
          <p>{values[`walk.${room.id}`]}</p>
        </div>
        <button type="button" onClick={() => go((at + 1) % ROOMS.length)}>
          <span>{at === ROOMS.length - 1 ? 'Start again' : 'Next room'}</span>
          <Arrow />
        </button>
      </div>
      <div className="plan" ref={plan} role="group" aria-label="Floor plan: choose a room">
        <svg viewBox="0 0 400 620" aria-hidden="true" focusable="false">
          {ROOMS.map((r, i) => (
            <g key={r.id} className={`plan__room${i === at ? ' is-on' : ''}`}>
              <rect x={r.box[0]} y={r.box[1]} width={r.box[2]} height={r.box[3]} />
              {THINGS[r.id]}
            </g>
          ))}
          <path className="plan__walls" d={WALLS} />
          <path className="plan__windows" d={WINDOWS} />
          <path className="plan__street" d="M0 604h400M0 616h400" />
          <g ref={walker} className="plan__walker" style={{ transform: place(...room.stand) }}>
            <path d="M0 0-32-64a72 72 0 0 1 64 0z" />
            <circle r="7.5" />
          </g>
        </svg>
        {ROOMS.map((r, i) => (
          <button
            key={r.id}
            type="button"
            className={`plan__press plan__press--${r.id}`}
            aria-pressed={i === at}
            onClick={() => go(i)}
            style={{ '--x': r.box[0] / 4, '--y': r.box[1] / 6.2, '--w': r.box[2] / 4, '--h': r.box[3] / 6.2 } as CSSProperties}
          >
            <span>{r.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
