import { useId, type ReactNode } from 'react';
import { milestones, reportYear } from '../content/impact';
import { programs } from '../content/programs';
import { stories } from '../content/stories';
import { ProgramFigures, StorySlip } from './impact-print';
import { InkIcon, PerforationRule } from './print-art';
import { Spread } from './print-layout';

export function ReportSun() {
  const id = useId();
  const rays = Array.from({ length: 24 }, (_, i) => {
    const angle = (i * 15 * Math.PI) / 180;
    const inner = 114;
    const outer = i % 2 === 0 ? 134 : 124;
    return {
      x1: +(140 + Math.cos(angle) * inner).toFixed(1),
      y1: +(140 + Math.sin(angle) * inner).toFixed(1),
      x2: +(140 + Math.cos(angle) * outer).toFixed(1),
      y2: +(140 + Math.sin(angle) * outer).toFixed(1),
      major: i % 2 === 0,
    };
  });

  return <svg
    viewBox="0 0 280 280"
    aria-hidden="true"
    className="mx-auto block w-full max-w-[17.5rem] drop-shadow-[4px_5px_0_color-mix(in_srgb,var(--art-plum)_28%,transparent)]"
  >
    <defs>
      <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
        <circle cx="1.8" cy="1.8" r="1.2" fill="var(--art-plum)" opacity=".45" />
      </pattern>
      <clipPath id={`${id}-disc`}>
        <circle cx="140" cy="140" r="96" />
      </clipPath>
    </defs>

    {/* Radiating risograph sunburst rays */}
    <g strokeLinecap="round">
      {rays.map((ray, index) => (
        <line
          key={index}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke={ray.major ? 'var(--art-plum)' : 'var(--coral)'}
          strokeWidth={ray.major ? 3.2 : 2.2}
        />
      ))}
    </g>

    {/* Four corner riso sparkle stars */}
    <g fill="var(--art-plum)">
      <path d="m32 42 4 9 9 4-9 3-4 10-3-10-10-3 10-4z" />
      <path d="m246 46 3 7 8 3-8 3-3 8-3-8-7-3 7-3z" fill="var(--coral)" />
      <path d="m36 226 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--mint)" />
      <path d="m244 224 4 8 8 3-8 3-4 8-3-8-8-3 8-3z" />
    </g>

    {/* Offset risograph overprint shadow disc */}
    <circle cx="145" cy="144" r="102" fill="var(--art-plum)" opacity=".28" />

    {/* Outer stamp seal rim */}
    <circle cx="140" cy="140" r="103" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="2.5" />

    {/* Subtle 82/11/7 dollar allocation ring (r=99, circumference ~622) */}
    <g transform="rotate(-90 140 140)" fill="none" strokeWidth="5.5">
      <circle cx="140" cy="140" r="98" stroke="var(--mint)" strokeDasharray="504 622" />
      <circle cx="140" cy="140" r="98" stroke="var(--coral)" strokeDasharray="68 622" strokeDashoffset="-507" />
      <circle cx="140" cy="140" r="98" stroke="var(--art-plum)" strokeDasharray="41 622" strokeDashoffset="-578" />
    </g>

    {/* Main marigold sun disc with halftone screen */}
    <circle cx="140" cy="140" r="93" fill="var(--sun)" stroke="var(--art-ink)" strokeWidth="2" />
    <circle cx="140" cy="140" r="93" fill={`url(#${id}-dots)`} opacity=".62" />
    <circle cx="140" cy="140" r="85" fill="none" stroke="var(--art-ink)" strokeWidth="1.5" strokeDasharray="4 5" opacity=".55" />

    {/* Clipped interior scene: Open Hands emblem + Providence roofline */}
    <g clipPath={`url(#${id}-disc)`}>
      {/* Rising open hand with riso offset */}
      <g transform="translate(88 46) scale(2.05)">
        <path
          d="M12 24V17c0-2 2-3 3-1l4 5V8c0-3 4-3 4 0v9h2V5c0-3 4-3 4 0v12h2V7c0-3 4-3 4 0v12h2v-7c0-3 4-3 4 0v11c0 8-5 13-11 14v5H19v-8c-4-3-7-6-7-10Z"
          fill="var(--coral)"
          transform="translate(2.2 1.8)"
        />
        <path
          d="M12 24V17c0-2 2-3 3-1l4 5V8c0-3 4-3 4 0v9h2V5c0-3 4-3 4 0v12h2V7c0-3 4-3 4 0v12h2v-7c0-3 4-3 4 0v11c0 8-5 13-11 14v5H19v-8c-4-3-7-6-7-10Z"
          fill="var(--art-plum)"
          stroke="var(--art-ink)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M27 31c-2-2-6-4-6-7 0-3 4-4 6-1 2-3 6-2 6 1 0 3-4 5-6 7Z"
          fill="var(--art-paper)"
        />
      </g>

      {/* Miniature Providence triple-decker roofline silhouette at base */}
      <g stroke="var(--art-ink)" strokeWidth="2" strokeLinejoin="round">
        <path d="M40 198 68 176 96 198v44H40z" fill="var(--mint)" />
        <path d="M36 200 68 174 100 200z" fill="var(--art-plum)" />
        <path d="M90 194 140 164 190 194v48H90z" fill="var(--coral)" />
        <path d="M84 196 140 160 196 196z" fill="var(--art-plum)" />
        <path d="M184 198 212 176 240 198v44h-56z" fill="var(--mint)" />
        <path d="M180 200 212 174 244 200z" fill="var(--art-plum)" />
        {/* Warm glowing windows */}
        <g fill="var(--sun)">
          <rect x="57" y="206" width="9" height="11" />
          <rect x="72" y="206" width="9" height="11" />
          <rect x="116" y="202" width="11" height="13" />
          <rect x="134.5" y="202" width="11" height="13" />
          <rect x="153" y="202" width="11" height="13" />
          <rect x="199" y="206" width="9" height="11" />
          <rect x="214" y="206" width="9" height="11" />
        </g>
      </g>
    </g>

    {/* Stamped edition year banner across lower rim */}
    <g transform="rotate(-3 140 212)">
      <rect x="86" y="196" width="112" height="36" rx="2" fill="var(--art-ink)" transform="translate(3 3)" />
      <rect x="86" y="196" width="112" height="36" rx="2" fill="var(--art-paper)" stroke="var(--art-ink)" strokeWidth="2.2" />
      <text
        x="142"
        y="222"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="24"
        letterSpacing="-0.03em"
        fill="var(--sun)"
        transform="translate(1.5 1.5)"
      >
        {reportYear}
      </text>
      <text
        x="142"
        y="222"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="24"
        letterSpacing="-0.03em"
        fill="var(--art-plum)"
      >
        {reportYear}
      </text>
    </g>
  </svg>;
}

export function ProgramLedger({ children }: { children: ReactNode }) {
  return <Spread>
    {children}
    <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
      {programs.map(program => <article key={program.id} className="border-l-2 border-line pl-4">
        <h3 className="mb-4 flex items-center gap-2 text-xl"><InkIcon name={program.icon} className="size-5 shrink-0" />{program.name}</h3>
        <ProgramFigures programId={program.id} ledger />
      </article>)}
    </div>
  </Spread>;
}

export function StorySpread({ children }: { children: ReactNode }) {
  return <Spread>
    {children}
    <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-5">
      {stories.map(story => <StorySlip story={story} key={story.id} />)}
    </div>
  </Spread>;
}

const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' });
export function MilestoneStrip({ children }: { children: ReactNode }) {
  return <Spread tone="surface">
    {children}
    <div className="mt-7 [--tear-paper:var(--surface)]"><PerforationRule /></div>
    <ol className="mt-6 grid gap-5 md:grid-cols-5">
      {milestones.map(({ id, month, title, detail }) => <li key={id} className="border-l-2 border-dashed border-line pl-3 md:border-l-0 md:border-t-2 md:pl-0 md:pt-3">
        <time dateTime={month} className="font-note text-accent-ink">{monthFormat.format(new Date(`${month}-01T12:00:00Z`))}</time>
        <h3 className="mt-2 text-[1.03rem]">{title}</h3><p className="mt-2">{detail}</p>
      </li>)}
    </ol>
  </Spread>;
}

export function ReportFootnote({ children }: { children: ReactNode }) {
  return <aside aria-label="Methodology" className="wrap my-12 border-y border-line py-4 text-sm text-muted md:my-16">{children}</aside>;
}
