import type { ReactNode } from 'react';
import type { ProgramData } from '../content/programs';
import { roles } from '../content/volunteer';
import { ProgramFigures } from './impact-print';
import { HalftoneBand, InkIcon, ProgramArt, TornEdge } from './print-art';
import { SiteLink } from './site-link';

export function ProgramChapter({ program, chapter, children }: { program: ProgramData; chapter: number; children: ReactNode }) {
  return <section id={program.id} aria-labelledby={`${program.id}-heading`} className="program-chapter section-space print-grain relative bg-bg">
    {chapter > 1 ? <TornEdge /> : null}
    <div className="wrap grid items-center gap-7 md:grid-cols-2 md:gap-13">
      <div className="chapter-art relative min-w-0 border border-line bg-raised p-2 md:p-6">
        <HalftoneBand />
        <span className="overprint absolute left-3 top-2 font-display text-[clamp(2rem,5vw,4.8rem)] leading-none tracking-tighter md:left-5 md:top-4" aria-hidden="true">{String(chapter).padStart(2, '0')}</span>
        <ProgramArt icon={program.icon} className="relative mx-auto w-full max-w-[27rem]" />
      </div>
      <div>
        <h2 id={`${program.id}-heading`} className="section-title">{program.name}</h2>
        <p className="mt-4 text-lg">{program.summary}</p>
        <dl className="my-6 grid">
          {children}
        </dl>
        <ProgramFigures programId={program.id} />
        <ul aria-label={`Volunteer roles for ${program.name}`} className="mt-6 flex flex-wrap gap-2">
          {roles.filter(role => role.programId === program.id).map(role => <li key={role.id}>
            <SiteLink className="flex items-center gap-1.5 border border-dashed border-line bg-raised px-3 py-2 text-sm font-black underline" href={`/volunteer/#${role.id}`}>
              <InkIcon name="hand" className="size-4" />{role.title}
            </SiteLink>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}

export function ProgramDetail({ children, value }: { children: ReactNode; value: string }) {
  return <div className="grid gap-x-3 border-t border-line py-2.5 sm:grid-cols-[4rem_1fr]">
    <dt className="font-black text-accent-ink">{children}</dt><dd>{value}</dd>
  </div>;
}
