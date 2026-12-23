import type { ReactNode } from 'react';

/**
 * One house of the street, drawn from a meeting's length: 6 units of width per minute, always 400 high, so every
 * house shares one scale. `variant` (0 to 4) picks the type of house. Colours come from site.css (.house …).
 */
export const UNITS = 6;
export const HOUSE_HEIGHT = 400;
const GROUND = HOUSE_HEIGHT;

export function House({ minutes, variant }: { minutes: number; variant: number }) {
  const w = minutes * UNITS;
  const draw = [cottage, townhouse, shotgun, hipped, gallery][variant % 5];
  return (
    <svg className="house" viewBox={`0 0 ${w} ${HOUSE_HEIGHT}`} aria-hidden="true" focusable="false">
      {draw(w)}
    </svg>
  );
}

const poly = (...points: number[]) => points.join(' ');
/** `n` positions spread evenly between two edges. */
const spread = (n: number, from: number, to: number) => Array.from({ length: n }, (_, i) => from + ((i + 0.5) * (to - from)) / n);
const odd = (n: number) => Math.max(1, n % 2 ? n : n - 1);

function win(x: number, y: number, h = 72, w = 32): ReactNode {
  return (
    <g key={`w${x}-${y}`}>
      <path className="h-shutter" d={`M${x - w / 2 - 15} ${y}h13v${h}h-13zM${x + w / 2 + 2} ${y}h13v${h}h-13z`} />
      <rect className="h-glass" x={x - w / 2} y={y} width={w} height={h} />
      <path className="h-line" d={`M${x} ${y}v${h}M${x - w / 2} ${y + h / 2}h${w}M${x - w / 2 - 4} ${y + h + 3}h${w + 8}`} />
    </g>
  );
}

function door(x: number, floor: number, h = 96, w = 44): ReactNode {
  return (
    <g key="door">
      <rect className="h-glass" x={x - w / 2} y={floor - h - 18} width={w} height={14} />
      <rect className="h-inside" x={x - w / 2} y={floor - h} width={w} height={h} />
      <g className="h-door">
        <rect className="h-leaf" x={x - w / 2} y={floor - h} width={w} height={h} />
        <path className="h-panel" d={`M${x - w / 2 + 7} ${floor - h + 9}h${w - 14}v${h * 0.42}h${14 - w}zM${x - w / 2 + 7} ${floor - h * 0.44}h${w - 14}v${h * 0.35}h${14 - w}z`} />
      </g>
      <path className="h-line" d={`M${x - w / 2 - 5} ${floor}v${-h - 23}h${w + 10}v${h + 23}`} />
    </g>
  );
}

function steps(x: number, floor: number, w = 64): ReactNode {
  const n = 4;
  const rise = (GROUND - floor) / n;
  return (
    <g key="steps">
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} className="h-step" x={x - w / 2 - i * 5} y={floor + i * rise} width={w + i * 10} height={rise} />
      ))}
    </g>
  );
}

const rail = (from: number, to: number, y: number, h = 30): ReactNode => (
  <path
    key={`r${from}-${y}`}
    className="h-line"
    d={`M${from} ${y - h}H${to}M${from} ${y - 5}H${to}${Array.from({ length: Math.max(0, Math.floor((to - from) / 9)) }, (_, i) => `M${from + (i + 1) * 9} ${y - h}v${h - 5}`).join('')}`}
  />
);
const chimney = (x: number, y: number, h: number): ReactNode => (
  <g key={`c${x}`}>
    <rect className="h-brick" x={x - 11} y={y} width={22} height={h} />
    <rect className="h-brick" x={x - 14} y={y - 7} width={28} height={8} />
  </g>
);
/** The raised brick footing, with vents, none behind the steps. */
const piers = (from: number, to: number, y: number, stepsAt: number): ReactNode => (
  <g key="piers">
    <rect className="h-shade" x={from} y={y} width={to - from} height={GROUND - y} />
    <path className="h-line" d={`M${from} ${y}H${to}`} />
    {spread(Math.max(2, Math.round((to - from) / 70)), from, to)
      .filter((x) => Math.abs(x - stepsAt) > 58)
      .map((x) => (
      <path key={x} className="h-line" d={`M${x - 10} ${y + 12}h20v18h-20z`} />
    ))}
  </g>
);

/** A raised cottage: a long porch, posts, one dormer. */
function cottage(w: number): ReactNode {
  const floor = 348;
  const mid = w / 2;
  const posts = spread(odd(Math.round(w / 74)) + 1, 0, w).map((x) => Math.min(Math.max(x, 24), w - 24));
  const sides = Math.max(1, Math.floor((mid - 60) / 76));
  return (
    <>
      {chimney(w * 0.72, 66, 80)}
      <path className="h-roof" d={`M${poly(42, 176, 96, 92, w - 96, 92, w - 42, 176)}z`} />
      <path className="h-wall" d={`M${mid - 30} 150v-40h60v40z`} />
      <path className="h-roof" d={`M${poly(mid - 40, 112, mid, 80, mid + 40, 112)}z`} />
      <rect className="h-glass" x={mid - 13} y={116} width={26} height={28} />
      <path className="h-line" d={`M${mid} 116v28M${mid - 13} 130h26`} />
      <rect className="h-wall" x={26} y={204} width={w - 52} height={floor - 204} />
      {piers(26, w - 26, floor, mid)}
      {spread(sides, 34, mid - 34).map((x) => win(x, 236, 84))}
      {spread(sides, mid + 34, w - 34).map((x) => win(x, 236, 84))}
      {door(mid, floor)}
      <path className="h-roof" d={`M${poly(6, 206, 42, 172, w - 42, 172, w - 6, 206)}z`} />
      {posts.map((x) => (
        <rect key={x} className="h-post" x={x - 4} y={206} width={8} height={floor - 206} />
      ))}
      {rail(24, mid - 42, floor)}
      {rail(mid + 42, w - 24, floor)}
      {steps(mid, floor)}
    </>
  );
}

/** Three floors on a narrow lot: a bracketed cornice and a high stoop. */
function townhouse(w: number): ReactNode {
  const floor = 336;
  const bays = Math.max(2, Math.round((w - 28) / 78));
  const xs = spread(bays, 20, w - 20);
  return (
    <>
      <rect className="h-wall h-wall--b" x={14} y={34} width={w - 28} height={GROUND - 34} />
      <rect className="h-shade" x={14} y={floor} width={w - 28} height={GROUND - floor} />
      <path className="h-line" d={`M14 ${floor}H${w - 14}`} />
      <rect className="h-roof" x={5} y={18} width={w - 10} height={17} />
      {spread(Math.round(w / 26), 10, w - 10).map((x) => (
        <rect key={x} className="h-roof" x={x - 3} y={35} width={6} height={11} />
      ))}
      {xs.map((x) => win(x, 62, 58))}
      {xs.map((x) => win(x, 144, 66))}
      {xs.slice(1).map((x) => win(x, 232, 82))}
      {xs.slice(1).map((x) => (
        <path key={x} className="h-line" d={`M${x - 14} ${floor + 16}h28v26h-28z`} />
      ))}
      {door(xs[0], floor)}
      {steps(xs[0], floor, 58)}
    </>
  );
}

/** A shotgun house: one room wide, its gable to the street. */
function shotgun(w: number): ReactNode {
  const floor = 356;
  const bays = Math.max(2, Math.round(w / 90));
  const xs = spread(bays, 26, w - 26);
  return (
    <>
      <rect className="h-wall h-wall--c" x={22} y={214} width={w - 44} height={floor - 214} />
      {piers(22, w - 22, floor, xs[0] + 2)}
      <path className="h-roof" d={`M${poly(8, 218, w / 2, 122, w - 8, 218)}z`} />
      <path className="h-wall" d={`M${poly(40, 208, w / 2, 142, w - 40, 208)}z`} />
      <circle className="h-glass" cx={w / 2} cy={184} r={11} />
      <path className="h-line" d={`M${w / 2 - 11} 184h22M${w / 2} 173v22`} />
      {xs.slice(1).map((x) => win(x, 252, 78))}
      {door(xs[0] + 2, floor, 94, 40)}
      {steps(xs[0] + 2, floor, 52)}
    </>
  );
}

/** Two floors under a hipped roof, the door to one side under a hood. */
function hipped(w: number): ReactNode {
  const floor = 350;
  const bays = Math.max(2, Math.round((w - 36) / 78));
  const xs = spread(bays, 24, w - 24);
  const last = xs[xs.length - 1];
  return (
    <>
      {chimney(w * 0.3, 46, 60)}
      <rect className="h-wall h-wall--d" x={18} y={132} width={w - 36} height={floor - 132} />
      {piers(18, w - 18, floor, last)}
      <path className="h-roof" d={`M${poly(4, 136, 66, 74, w - 66, 74, w - 4, 136)}z`} />
      <path className="h-line" d={`M18 232H${w - 18}`} />
      {xs.map((x) => win(x, 152, 62))}
      {xs.slice(0, -1).map((x) => win(x, 252, 80))}
      {door(last, floor, 88)}
      <path className="h-roof" d={`M${poly(last - 40, 238, last - 28, 226, last + 28, 226, last + 40, 238)}z`} />
      {steps(last, floor, 58)}
    </>
  );
}

/** A double gallery: columns and railings on both floors. */
function gallery(w: number): ReactNode {
  const floor = 350;
  const upper = 226;
  const bays = odd(Math.round((w - 48) / 84));
  const xs = spread(bays, 34, w - 34);
  const mid = xs[(bays - 1) / 2];
  const posts = [30, ...xs.slice(0, -1).map((x, i) => (x + xs[i + 1]) / 2), w - 30];
  return (
    <>
      {chimney(52, 34, 60)}
      {chimney(w - 52, 34, 60)}
      <rect className="h-wall h-wall--b" x={24} y={104} width={w - 48} height={floor - 104} />
      {piers(24, w - 24, floor, mid)}
      <path className="h-roof" d={`M${poly(6, 106, 50, 66, w - 50, 66, w - 6, 106)}z`} />
      {xs.map((x) => win(x, 126, 78))}
      {xs.filter((x) => x !== mid).map((x) => win(x, 252, 78))}
      {door(mid, floor, 90)}
      <rect className="h-roof" x={14} y={upper} width={w - 28} height={7} />
      {rail(30, w - 30, upper)}
      {posts.map((x) => (
        <g key={x}>
          <rect className="h-post" x={x - 5} y={106} width={10} height={upper - 106} />
          <rect className="h-post" x={x - 5} y={upper + 7} width={10} height={floor - upper - 7} />
        </g>
      ))}
      {rail(30, mid - 40, floor)}
      {rail(mid + 40, w - 30, floor)}
      {steps(mid, floor)}
    </>
  );
}
