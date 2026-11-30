import type { ReactNode } from 'react';
import { hub, serviceArea } from '../content/business';
import { site } from '../lib/site';
import { formatCount, reportYear, stats } from '../content/impact';
import { programs } from '../content/programs';
import { openRoleCount } from '../content/volunteer';
import { NextOrientation } from './orientation-dates';
import { HalftoneBand, InkIcon, InkSwatches, NeighbourhoodHeroArt, PerforationRule, ProgramArt, RegistrationMarks, StampEdge, Staple, TornEdge } from './print-art';
import { SiteLink } from './site-link';

export function HomeHero({ children }: { children: ReactNode }) {
  const meals = stats.find(stat => stat.id === 'meals-shared')!;
  return <section className="hero-ground print-grain overflow-clip bg-bg">
    <div aria-hidden="true" className="riso-sunburst" />
    <RegistrationMarks className="text-accent-ink" />
    <div className="wrap relative z-1 grid items-center gap-8 pt-8 pb-14 md:gap-10 md:pt-10 md:pb-16 lg:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] lg:min-h-[min(41rem,calc(100svh-5.6rem))] lg:py-10">
      <div className="relative z-3">
        {children}
        <nav aria-label="Our four programs" className="mt-7 border-t border-dashed border-line pt-4 md:mt-8">
          <p className="mb-2.5 font-note text-sm text-muted">Four ways we show up{serviceArea ? ` across ${serviceArea}` : ''}:</p>
          <ul className="flex flex-wrap gap-2">
            {programs.map(program => <li key={program.id}>
              <SiteLink href={`/programs/#${program.id}`} className="hero-program-pill">
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ background: 'var(--spot)' }} data-spot={program.accent} />
                {program.name}
              </SiteLink>
            </li>)}
          </ul>
        </nav>
      </div>
      <div className="relative mx-auto w-full max-w-[44rem] pb-6 md:pb-4 lg:max-w-none">
        <div className="crop-plate">
          <NeighbourhoodHeroArt priority className="hero-artwork" />
        </div>
        <div className="hero-insert settle-in print-grain max-w-full bg-sun px-4 pt-3.5 pb-2 text-dark-ink sm:px-5 sm:pt-4 sm:pb-2.5">
          <Staple />
          <strong data-hero-stat="meals-shared" className="block wrap-anywhere font-display text-[clamp(1.45rem,3.1vw,2.55rem)] leading-[1.02] tracking-tighter">{formatCount(meals.value)}</strong>
          <span className="font-note text-xs sm:text-sm">{meals.label} in {reportYear}</span>
        </div>
      </div>
    </div>
  </section>;
}

export function HomeHeading({ children }: { children: string }) {
  const lastSpace = children.lastIndexOf(' ');
  return <h1 className="hero-title wrap-anywhere">
    {lastSpace >= 0 ? <>{children.slice(0, lastSpace)}{' '}<br /></> : null}
    <span className="overprint">{children.slice(lastSpace + 1)}</span>
  </h1>;
}

export function HeroActions({ children }: { children: ReactNode }) {
  return <div className="mt-5 flex flex-wrap gap-3 md:mt-7">{children}</div>;
}

export function Mission({ children }: { children: ReactNode }) {
  return <section className="ink-band print-grain section-space relative">
    <TornEdge /><HalftoneBand />
    <RegistrationMarks className="text-sun" />
    <div className="wrap relative">{children}</div>
  </section>;
}

export function Values({ children }: { children: ReactNode }) {
  return <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 md:mt-10 md:gap-x-10">{children}</ul>;
}

export function Value({ children }: { children: ReactNode }) {
  return <li className="flex items-center gap-2 border border-sun/45 bg-black/15 px-3.5 py-1.5 font-note text-base text-sun md:text-lg"><InkIcon name="arrow" className="size-4 shrink-0 -rotate-12" />{children}</li>;
}

export function ProgramZines({ children }: { children: ReactNode }) {
  const rotations = ['md:-rotate-2 lg:-translate-y-3', 'md:rotate-2 lg:translate-y-5', 'md:-rotate-1 lg:-translate-y-1', 'md:rotate-2 lg:translate-y-7'];
  return <section className="section-space print-grain paper-grid relative bg-surface">
    <TornEdge /><HalftoneBand />
    <RegistrationMarks className="text-accent-ink" />
    <div className="wrap relative">{children}
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-13 lg:grid-cols-4">
        {programs.map((program, index) => {
          const stat = stats.find(item => item.programId === program.id && item.headline)!;
          return <li key={program.id} className={`zine-page print-grain border border-line bg-raised ${rotations[index]}`}>
            <div aria-hidden="true" className="zine-band" data-spot={program.accent} />
            <SiteLink className="block h-full px-4 pb-5 no-underline hover:no-underline" href={`/programs/#${program.id}`}>
              <ProgramArt icon={program.icon} className="mx-auto -mt-1.5 w-[110%] max-w-none sm:-mt-4" />
              <h3 className="mb-2 text-[clamp(1.18rem,2vw,1.65rem)] underline decoration-1 underline-offset-4">{program.name}</h3>
              <p>{program.summary}</p>
              <p className="mt-4 border-t border-dashed border-line pt-2 text-sm font-bold"><strong className="text-accent-ink">{formatCount(stat.value)}</strong> {stat.label}</p>
            </SiteLink>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

export function VolunteerTeaser({ children }: { children: ReactNode }) {
  return <section className="print-grain relative bg-sun py-12 text-dark-ink [--focus:#2A2230] [--tear-paper:var(--sun)] md:py-16">
    <StampEdge /><StampEdge bottom />
    <div className="wrap relative">
      <PerforationRule />
      <div className="mt-6 grid items-end gap-6 md:grid-cols-[auto_1fr] md:gap-9">
        <p className="notice-count border-dark-ink/30 font-display text-[clamp(2.6rem,6.4vw,6rem)] leading-none tracking-tight md:border-r md:pr-9">
          <span data-open-roles>{openRoleCount}</span><span className="ml-2 font-sans text-lg font-black md:block md:text-xl">{openRoleCount === 1 ? 'role open' : 'roles open'}</span>
        </p>
        <div><NextOrientation />{children}</div>
      </div>
    </div>
  </section>;
}

export function HomeWordmark() {
  return <p className="eyebrow mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-accent-ink md:mb-5">
    <InkSwatches />
    <span className="wrap-anywhere">{site.name}</span>
    {hub && <>
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent-ink" />
      <span className="wrap-anywhere">{[hub.city, hub.region].filter(Boolean).join(', ')}</span>
    </>}
  </p>;
}
