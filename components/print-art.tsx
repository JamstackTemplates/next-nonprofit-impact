import { useId, type ReactNode } from 'react';
import type { ProgramIcon } from '../content/programs';
import { asset } from '../lib/paths';

export function NeighbourhoodHeroArt({
  className = '',
  priority = false,
  alt = 'Risograph illustration of a Providence neighbourhood showing the Pantry on Wheels grocery van, a volunteer reading with a child on porch steps, a warm home being weather-stripped, and a teenager shaking hands with a job mentor beneath a marigold sun.',
}: {
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  const fetchPriority = priority ? 'high' : undefined;
  return <>
    <img
      src={asset('/hero-light.jpg')}
      alt={alt}
      width={1200}
      height={896}
      decoding="async"
      fetchPriority={fetchPriority}
      className={`hero-img-light ${className}`}
    />
    <img
      src={asset('/hero-dark.jpg')}
      alt={alt}
      width={1200}
      height={896}
      decoding="async"
      fetchPriority={fetchPriority}
      className={`hero-img-dark ${className}`}
    />
  </>;
}

const sun = 'var(--sun)';
const plum = 'var(--art-plum)';
const mint = 'var(--mint)';
const coral = 'var(--coral)';
const cream = 'var(--art-paper)';
const ink = 'var(--art-ink)';
const palm = 'M12 24V17c0-2 2-3 3-1l4 5V8c0-3 4-3 4 0v9h2V5c0-3 4-3 4 0v12h2V7c0-3 4-3 4 0v12h2v-7c0-3 4-3 4 0v11c0 8-5 13-11 14v5H19v-8c-4-3-7-6-7-10Z';
const heart = 'M27 31c-2-2-6-4-6-7 0-3 4-4 6-1 2-3 6-2 6 1 0 3-4 5-6 7Z';

export function OpenHandsMark({ className }: { className?: string }) {
  return <svg className={className} viewBox="8 0 39 45" aria-hidden="true">
    <path d={palm} fill={sun} transform="translate(4 2)" />
    <path d={palm} fill={plum} />
    <path d={heart} fill={cream} />
  </svg>;
}

function Roof({ x, y, color, flip = false }: { x: number; y: number; color: string; flip?: boolean }) {
  return <g transform={`translate(${x} ${y}) ${flip ? 'scale(-1 1)' : ''}`} stroke={ink} strokeWidth="2" strokeLinejoin="round">
    <path d="M3 39 38 4l32 23V12h9v26l20 12H4z" fill={plum} />
    <path d="M8 46h84v108H8z" fill={color} />
    <path d="M2 48h95l-5 8H8zM2 81h95l-5 8H8zM2 114h95l-5 8H8z" fill={cream} />
    <path d="M16 60h13v16H16zm26 0h13v16H42zm27 0h13v16H69zM16 94h13v15H16zm26 0h13v15H42zm27 0h13v15H69zM16 128h13v15H16zm53 0h13v15H69z" fill={sun} />
    <path d="M42 128h13v27H42zM10 50h84M10 83h84m-84 33h84" fill={ink} />
  </g>;
}

export function HandsHero({ className }: { className?: string }) {
  const id = useId();
  return <svg className={className} viewBox="0 0 670 570" aria-hidden="true">
    <defs>
      <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
        <circle cx="1.5" cy="1.5" r="1.25" fill={plum} opacity=".65" />
      </pattern>
      <pattern id={`${id}-grain`} width="13" height="9" patternUnits="userSpaceOnUse">
        <path d="M1 3h1m3 3h1m5-4h1M9 8h1" stroke={cream} strokeOpacity=".17" />
      </pattern>
      <clipPath id={`${id}-frame`}><path d="M0 0h670v570H0z" /></clipPath>
    </defs>
    <g clipPath={`url(#${id}-frame)`}>
      <path d="M96 341a235 235 0 1 1 470 0v107H96z" fill={sun} transform="translate(8 4)" />
      <path d="M96 341a235 235 0 1 1 470 0v107H96z" fill={`url(#${id}-dots)`} opacity=".78" />
      <path d="M116 98 77 54m115 6-15-39m116 41 8-41m111 52 22-41m67 83 36-35m18 115 57-27m-35 113 64-7M66 184l-34-21m20 101-43-6" fill="none" stroke={plum} strokeWidth="5" strokeLinecap="round" />
      <path d="m67 129 6 13 13 5-13 4-6 14-5-14-13-4 13-5zm473 5 6 15 16 5-16 5-6 15-5-15-15-5 15-5zM356 54l5 12 13 5-13 4-5 13-4-13-13-4 13-5zM617 321l4 11 12 4-12 4-4 12-4-12-12-4 12-4z" fill={plum} />

      {/* Four arms with separate silhouettes, cuffs and objects. */}
      <g stroke={ink} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M114 469 61 323l-1-47 9-24c4-10 15-5 13 4l-3 21 18-6-7-45c-2-10 10-13 14-4l11 37 5-1-3-42c-1-9 11-12 14-2l6 47 5 0 1-23c0-10 12-10 13-1l2 38c1 17-9 32-19 46l54 134Z" fill={plum} stroke="none" transform="translate(5 5)" />
        <path d="M114 469 61 323l-1-47 9-24c4-10 15-5 13 4l-3 21 18-6-7-45c-2-10 10-13 14-4l11 37 5-1-3-42c-1-9 11-12 14-2l6 47 5 0 1-23c0-10 12-10 13-1l2 38c1 17-9 32-19 46l54 134Z" fill={coral} />
        <path d="m76 377 78-28 43 114-78 23z" fill={plum} />
        <path d="m79 375 76-27 8 22-77 28z" fill={cream} />
        <path d="M107 277c13 1 24 6 30 15m-53 14c7-8 12-10 17-11" fill="none" />
        <g transform="rotate(-13 122 224)">
          <path d="m88 199 13-31h59l15 22-7 54H96z" fill={mint} />
          <path d="M115 186v-20c0-24 31-25 31 0v20" fill="none" strokeWidth="4" />
          <path d="m88 199 14 10 72-19m-64 23 4 23m40-26-3 24" fill="none" />
          <path d="M142 175c13-3 24-20 20-28-8-8-17 10-24 27z" fill={coral} />
          <path d="M160 147c-1-12 3-16 7-15 4 3 1 10-2 14 7-7 13-7 15-3-1 5-11 7-17 7" fill={mint} />
        </g>

        <path d="m237 469-17-166c-2-14-15-27-16-39l-5-35c-1-9 10-12 14-4l8 16 2-3-8-48c-2-10 10-13 13-3l11 40 4-1v-48c0-10 13-11 14-1l4 47 5 0 6-38c1-10 14-8 13 1l-6 60 7-10c8-10 17-1 12 8l-14 37c-5 12-16 22-19 31l37 153Z" fill={plum} stroke="none" transform="translate(6 4)" />
        <path d="m237 469-17-166c-2-14-15-27-16-39l-5-35c-1-9 10-12 14-4l8 16 2-3-8-48c-2-10 10-13 13-3l11 40 4-1v-48c0-10 13-11 14-1l4 47 5 0 6-38c1-10 14-8 13 1l-6 60 7-10c8-10 17-1 12 8l-14 37c-5 12-16 22-19 31l37 153Z" fill="#B95F47" />
        <path d="m225 362 57-11 29 122-73 9z" fill={mint} />
        <path d="m224 361 59-10 5 20-62 11z" fill={sun} />
        <path d="M229 268c14 0 24 6 30 17m7-28 12-11" fill="none" />
        <g transform="rotate(8 244 179)">
          <path d="M244 166c-13-16-34-22-58-17l8 49c22-6 40-4 55 7 18-15 38-17 57-13l1-50c-25-4-46 4-63 24z" fill={plum} transform="translate(4 4)" />
          <path d="M244 161c-14-16-36-22-59-17l8 49c22-6 40-4 55 7 18-15 38-17 57-13l1-50c-25-4-46 4-62 24z" fill={cream} />
          <path d="m244 161 4 39m-49-44c15-2 26 3 35 9m-33 2c15-2 27 3 35 9m-33 2c15-2 24 2 33 7m24-23c9-8 24-13 35-12m-34 23c10-8 23-12 34-12m-33 23c10-7 22-11 33-12" fill="none" stroke={plum} />
        </g>

        <path d="m355 472 13-132-17-38c-8-17-11-39-9-55l4-32c1-10 14-11 15 0l1 27 4-1 8-49c2-12 15-11 14 1l-3 45 6 0 12-39c4-10 16-7 13 4l-8 39 5 2 10-24c4-9 15-6 13 4l-9 39 11-5c9-5 16 4 9 11l-25 27c-10 11-14 22-15 37l7 136Z" fill={plum} stroke="none" transform="translate(5 5)" />
        <path d="m355 472 13-132-17-38c-8-17-11-39-9-55l4-32c1-10 14-11 15 0l1 27 4-1 8-49c2-12 15-11 14 1l-3 45 6 0 12-39c4-10 16-7 13 4l-8 39 5 2 10-24c4-9 15-6 13 4l-9 39 11-5c9-5 16 4 9 11l-25 27c-10 11-14 22-15 37l7 136Z" fill="#E6A175" />
        <path d="m367 362 44 3 10 116-72-3z" fill={coral} />
        <path d="m367 361 45 3 2 20-50-3z" fill={cream} />
        <path d="M374 278c7 1 17 6 19 17m30-27-13 8" fill="none" />
        <g transform="rotate(9 394 207)">
          <path d="m354 190 41-42 43 43-9 0v54h-68v-54z" fill={plum} transform="translate(5 4)" />
          <path d="m354 190 41-42 43 43-9 0v54h-68v-54z" fill={cream} />
          <path d="m348 191 46-45 50 45" fill="none" stroke={plum} strokeWidth="7" />
          <path d="M394 224c-14-9-18-15-13-21 4-5 10-3 13 2 4-5 10-7 14-2 5 6 0 13-14 21z" fill={coral} />
          <path d="M368 231h13m28 0h13" fill="none" />
        </g>

        <path d="m474 459 39-113c3-13-25-55-17-70l19-37c5-10 16-4 13 5l-7 25 7 3 22-40c6-11 16-4 12 5l-16 35 5 3 24-38c7-10 18-3 12 7l-21 38 6 4 18-21c7-8 17 0 11 8l-29 46c-7 12-18 23-23 36l-23 124Z" fill={plum} stroke="none" transform="translate(5 5)" />
        <path d="m474 459 39-113c3-13-25-55-17-70l19-37c5-10 16-4 13 5l-7 25 7 3 22-40c6-11 16-4 12 5l-16 35 5 3 24-38c7-10 18-3 12 7l-21 38 6 4 18-21c7-8 17 0 11 8l-29 46c-7 12-18 23-23 36l-23 124Z" fill="#914636" />
        <path d="m501 381 48 15-17 91-65-20z" fill={sun} />
        <path d="m501 381 48 15-4 19-50-16z" fill={mint} />
        <path d="M520 298c10 2 15 7 18 17m4-22c9 6 16 8 24 9" fill="none" />
        <g transform="rotate(17 555 240)">
          <path d="M550 224c-8-22-19-46-8-53 12-8 36 22 16 53" fill="none" stroke={plum} strokeWidth="6" />
          <path d="M528 216h55v61h-55z" fill={plum} transform="translate(4 4)" />
          <path d="M528 216h55v61h-55z" fill={mint} />
          <path d="M543 224h25m-30 38h34m-34 6h25m-10-29a5 5 0 1 0 1 0m-10 17c1-9 18-9 20 0z" fill="none" />
        </g>
      </g>
      <path d="M0 452c50-6 67-6 109 3 94 15 178-32 262-22 108 16 166-6 299 8v129H0z" fill={`url(#${id}-dots)`} />
      <Roof x={23} y={435} color={mint} />
      <Roof x={121} y={459} color={coral} />
      <Roof x={217} y={437} color={cream} />
      <Roof x={314} y={461} color={mint} />
      <Roof x={410} y={437} color={coral} />
      <Roof x={601} y={456} color={cream} flip />
      <Roof x={599} y={427} color={mint} />
      <path d="M0 0h670v570H0z" fill={`url(#${id}-grain)`} pointerEvents="none" />
    </g>
  </svg>;
}

type IconName = ProgramIcon | 'hand' | 'clock' | 'pin' | 'calendar' | 'envelope' | 'phone' | 'heart' | 'arrow';
const iconPaths: Record<IconName, ReactNode> = {
  hand: <path d="M6 12V8a1 1 0 0 1 2 0v3-6a1 1 0 0 1 2 0v5-7a1 1 0 0 1 2 0v7-6a1 1 0 0 1 2 0v7l2-3c1-1 3 0 2 2l-2 5c-1 3-2 4-4 5v2H7v-5l-4-4c-1-2 1-3 2-2l2 2" />,
  basket: <path d="m3 10 3 10h12l3-10zm4 0 3-6m7 6-3-6m-5 9v4m6-4v4M2 10h20" />,
  book: <path d="M12 6C8 3 5 4 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2zm0 0v14M5 8l4 1m6 0 4-1" />,
  house: <path d="m2 11 10-9 10 9M5 9v12h14V9m-9 12v-7h4v7" />,
  badge: <path d="m8 2 4 5 4-5m-11 5h14v15H5zm4 11h6m-3-7a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 3" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="2.5" /></>,
  calendar: <path d="M3 5h18v16H3zm0 5h18M7 2v5m10-5v5m-9 7h2m4 0h2m-8 4h2" />,
  envelope: <path d="M2 5h20v14H2zm0 1 10 8L22 6" />,
  phone: <path d="M6 3 3 5c-2 6 9 17 15 16l3-3-5-4-2 2c-2 0-6-4-6-6l2-2z" />,
  heart: <path d="M12 20C7 16 2 13 2 8c0-5 7-7 10-2 4-5 10-3 10 2 0 5-5 8-10 12Z" />,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
};

export function InkIcon({ name, className = 'size-6' }: { name: IconName; className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g stroke={sun} opacity=".7" transform="translate(1 1)">{iconPaths[name]}</g>
    {iconPaths[name]}
  </svg>;
}

function MotifPlate({ children, className }: { children: ReactNode; className?: string }) {
  const id = useId();
  return <svg className={className} viewBox="0 0 280 180" aria-hidden="true">
    <defs><pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill={plum} opacity=".6" /></pattern></defs>
    <path d="M47 153a93 93 0 1 1 186 0z" fill={sun} opacity=".7" transform="translate(4 2)" />
    <path d="M47 153a93 93 0 1 1 186 0z" fill={`url(#${id})`} />
    <path d="M16 153c39-7 52 6 99 2 57-4 99-12 153 0v18H16z" fill={`url(#${id})`} />
    <g stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{children}</g>
    <path d="m26 104 9-4m-3 18 9-3m195-31 10-6m-6 17 11-2" stroke={plum} strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

export function PantryVan({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="M29 134V82h36l22-26h126v85H29z" fill={plum} transform="translate(5 5)" />
    <path d="M29 134V98l20-12 24-29h140v83H29z" fill={mint} />
    <path d="m43 96 13-7 24-24h24v31zM108 70h92v51h-92z" fill={cream} />
    <path d="M103 70h101l14 23H91z" fill={plum} />
    <path d="m112 71-7 21m25-21-5 21m22-21v21m17-21 4 21m13-21 6 21m12-21 9 21" fill="none" stroke={cream} strokeWidth="6" />
    <path d="M31 126h181v13H31z" fill={coral} />
    <circle cx="66" cy="140" r="14" fill={plum} /><circle cx="66" cy="140" r="5" fill={cream} />
    <circle cx="178" cy="140" r="14" fill={plum} /><circle cx="178" cy="140" r="5" fill={cream} />
    <path d="M116 112c2-10 10-10 13 0 1-11 11-11 13 0m13 0c0-10 13-10 13 0m4 0c1-11 12-10 13 0" fill={sun} />
    <path d="M110 112h83v10h-83zM211 141h41v17h-41z" fill={coral} />
    <path d="m219 141 7-12 6 12 6-14 8 14m-31 10h34" fill="none" />
  </MotifPlate>;
}

export function ReadingCorner({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="M44 138c-3-18 20-33 43-51 18-14 11-40 39-43 33-3 48 39 48 68 0 39-27 43-78 43-23 0-45-3-52-17z" fill={plum} transform="translate(6 5)" />
    <path d="M44 138c-3-18 20-33 43-51 18-14 11-40 39-43 33-3 48 39 48 68 0 39-27 43-78 43-23 0-45-3-52-17z" fill={mint} />
    <path d="M50 132c20 6 38-19 57-24 17-4 39 9 56 3M118 57c20 11 22 26 25 39" fill="none" />
    <path d="M205 151V55l-28-17m14 116h35" fill="none" stroke={plum} strokeWidth="6" />
    <path d="m163 32 23 6 4 31-41-12z" fill={coral} />
    <path d="m152 65-9 16m20-11-5 16m15-13 2 14" fill="none" />
    <path d="M157 143h78v14h-78z" fill={coral} />
    <path d="M164 131h76v12h-76z" fill={cream} />
    <path d="M174 119h57v12h-57z" fill={plum} />
    <path d="M183 124h39m-50 13h62m-69 12h60" stroke={ink} />
  </MotifPlate>;
}

export function WarmHome({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="M54 151V66l64-40 59 35V49h17v27l25 16h-18v60z" fill={plum} transform="translate(6 5)" />
    <path d="M54 151V66l64-40 59 35V49h17v27l25 16h-18v60z" fill={coral} />
    <path d="m47 72 71-49 91 60-12 9-80-51-63 42z" fill={plum} />
    <path d="M91 66h21v22H91zm42 0h20v22h-20zM72 106h25v25H72zm84 0h23v25h-23z" fill={sun} />
    <path d="M118 105h25v46h-25zM54 93h145M51 98h151" fill={cream} />
    <path d="M80 107v24m9-24v24m74-24v24m8-24v24m-68-64v20m41-20v20m-82 49h37m50 0h38" fill="none" />
    <path d="M183 36c-12-8 12-13 1-22m28 31c-12-8 11-13 0-23m18 42c-12-8 12-13 1-22" fill="none" stroke={plum} strokeWidth="4" />
  </MotifPlate>;
}

export function FirstJobBadge({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="M134 82c-9-17-33-50-14-63 26-12 54 4 27 62" fill="none" stroke={plum} strokeWidth="9" />
    <path d="M108 70h72v61h-72z" fill={plum} transform="translate(6 5)" />
    <path d="M108 70h72v61h-72z" fill={mint} />
    <path d="M126 77h37m-22 12a6 6 0 1 0 1 0m-11 19c0-11 23-11 23 0zm-6 7h37m-31 6h24" fill="none" />
    <path d="m32 125 46-36 46 32 26-5 37 30-32 19-31-6-35-12-24 12z" fill={coral} />
    <path d="m242 125-43-38-28 16-30 11-25 22c-5 6 6 11 14 7l19-11 31 21 25-1z" fill={cream} />
    <path d="m32 124 40-32 18 28-41 32z" fill={plum} />
    <path d="m242 124-39-35-16 28 41 34z" fill={mint} />
    <path d="m150 148 20 12m-30-6 16 12m-31-9 14 7" fill="none" />
  </MotifPlate>;
}

const motifs = { basket: PantryVan, book: ReadingCorner, house: WarmHome, badge: FirstJobBadge };
export function ProgramArt({ icon, className }: { icon: ProgramIcon; className?: string }) {
  const Motif = motifs[icon];
  return <Motif className={className} />;
}

export function TallyMarks({ count = 5, className }: { count?: number; className?: string }) {
  const strokes = ['m12 10-2 36', 'm24 6-2 39', 'm36 11-2 35', 'm49 7-3 36', 'M4 40 58 15'];
  return <svg className={className} viewBox="0 0 64 54" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
    {strokes.slice(0, count).map(d => <path key={d} d={d} />)}
  </svg>;
}

export function Staple() { return <span className="staple" aria-hidden="true" />; }
export function PaperClip() { return <span className="paper-clip" aria-hidden="true" />; }
export function TornEdge({ bottom = false }: { bottom?: boolean }) { return <div className={`torn-edge${bottom ? ' torn-edge-bottom' : ''}`} aria-hidden="true" />; }
export function StampEdge({ bottom = false }: { bottom?: boolean }) { return <div className={`stamp-edge${bottom ? ' stamp-edge-bottom' : ''}`} aria-hidden="true" />; }
export function RooflineEdge({ bottom = false }: { bottom?: boolean }) { return <div className={`roofline-edge${bottom ? ' roofline-edge-bottom' : ''}`} aria-hidden="true" />; }
export function PerforationRule() { return <div className="perforation" aria-hidden="true"><svg viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="5" cy="4.5" r="3" /><circle cx="5" cy="13.5" r="3" /><path d="m7.5 6 17.5 9M7.5 12 25 3" /></svg></div>; }
export function InkSwatches({ className = '' }: { className?: string }) {
  return <span className={`inline-flex items-center gap-1.5 ${className}`} aria-hidden="true">
    <span className="size-2 rounded-full bg-accent" />
    <span className="size-2 rounded-full bg-sun" />
    <span className="size-2 rounded-full bg-mint" />
    <span className="size-2 rounded-full bg-coral" />
  </span>;
}
export function RegistrationMarks({ className = '' }: { className?: string }) {
  return <div className={`pointer-events-none absolute inset-x-0 top-4 z-1 hidden justify-between px-5 opacity-45 md:flex ${className}`} aria-hidden="true">
    <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="10" cy="10" r="5" /><path d="M10 1v18M1 10h18" />
    </svg>
    <svg className="size-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.3">
      <circle cx="10" cy="10" r="5" /><path d="M10 1v18M1 10h18" />
    </svg>
  </div>;
}
export function HalftoneBand() {
  const id = useId();
  return <svg className="halftone-band" aria-hidden="true">
    <defs><pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="currentColor" />
    </pattern></defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>;
}

export function CoinStack({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="M54 117v29c0 24 112 23 112 0v-29m-90-23v28c0 25 112 25 112 0V94m-88-26v28c0 23 112 24 112 0V68" fill={coral} />
    <ellipse cx="110" cy="118" rx="56" ry="17" fill={sun} />
    <ellipse cx="132" cy="94" rx="56" ry="17" fill={sun} />
    <ellipse cx="156" cy="67" rx="56" ry="17" fill={sun} />
    <path d="M155 74c-7-5-18-10-16-14 2-6 14-6 17 0 4-6 16-6 18 0 2 5-11 10-19 14z" fill={plum} />
    <path d="M61 139v10m12-7v12m15-9v14m17-12v14m18-14v13m69-80v15m9-18v14" fill="none" />
  </MotifPlate>;
}

export function NotFoundArt({ className }: { className?: string }) {
  return <MotifPlate className={className}>
    <path d="m84 165 29-39-20-31c-5-9 4-14 10-8l15 11 0-30c0-7 9-8 11-1l4 23 6-32c2-8 12-6 12 2l-2 31 12-25c4-7 12-2 9 5l-9 28 13-13c6-5 13 2 8 8l-25 37-16 34z" fill={plum} transform="translate(4 3)" />
    <path d="m84 165 29-39-20-31c-5-9 4-14 10-8l15 11 0-30c0-7 9-8 11-1l4 23 6-32c2-8 12-6 12 2l-2 31 12-25c4-7 12-2 9 5l-9 28 13-13c6-5 13 2 8 8l-25 37-16 34z" fill={coral} />
    <path d="m99 146 45 10-5 17H79z" fill={mint} />
    <g transform="rotate(-15 172 48)">
      <path d="M137 23h73l-12 13 8 39h-72l8-27z" fill={plum} transform="translate(5 3)" />
      <path d="M137 23h73l-12 13 8 39h-72l8-27z" fill={cream} />
      <text x="169" y="58" textAnchor="middle" fill={sun} stroke="none" fontFamily="Bowlby One" fontSize="23" transform="translate(2 2)">404</text>
      <text x="169" y="58" textAnchor="middle" fill={plum} stroke="none" fontFamily="Bowlby One" fontSize="23">404</text>
    </g>
  </MotifPlate>;
}
