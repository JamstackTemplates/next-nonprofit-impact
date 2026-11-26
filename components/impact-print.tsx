import type { ReactNode } from 'react';
import { allocation, formatCount, stats } from '../content/impact';
import { programById } from '../content/programs';
import { stories } from '../content/stories';
import { CoinStack, HalftoneBand, ProgramArt, RegistrationMarks, RooflineEdge, TallyMarks, TornEdge } from './print-art';
import { TallyNumber } from './tally-number';

const tallyNotes: Readonly<Record<string, string>> = {
  'meals-shared': 'groceries at the door',
  'young-readers': 'books opened',
  'homes-warmed': 'drafts kept out',
  'first-jobs-started': 'first paycheques',
  'volunteer-hours': 'neighbours showed up',
};

export function ImpactTally({ children }: { children: ReactNode }) {
  return <section className="night-band print-grain section-space relative">
    <RooflineEdge /><HalftoneBand />
    <RegistrationMarks className="text-sun" />
    <div className="wrap relative">
      {children}
      <dl className="tally-grid mt-8 md:mt-11">
        {stats.filter(stat => stat.headline).map((stat, index) => <div className="tally-entry" key={stat.id} data-stat={stat.id}>
          <dt className="font-black">{stat.label}</dt>
          <dd><TallyNumber value={stat.value} />{stat.unit ? <span className="ml-2 text-sm font-bold">{stat.unit}</span> : null}
            <span className="mt-2 flex items-center gap-2 font-note text-[.88rem] text-mint md:text-base">
              <TallyMarks count={5 - index % 5} className="h-6 w-7 shrink-0" />{tallyNotes[stat.id]}
            </span>
          </dd>
        </div>)}
      </dl>
    </div>
  </section>;
}

export function ProgramFigures({ programId, ledger = false }: { programId: keyof typeof programById; ledger?: boolean }) {
  return <dl className={`grid gap-x-5 gap-y-4 ${ledger ? '' : 'grid-cols-2'}`}>{stats.filter(stat => stat.programId === programId).map(stat =>
    <div key={stat.id} className="flex flex-col-reverse border-t border-line pt-3">
      <dt className="text-sm font-bold">{stat.label}</dt>
      <dd className="overprint mb-1 wrap-anywhere font-display text-[clamp(1.75rem,4vw,3rem)] leading-none tracking-tight">{formatCount(stat.value)}</dd>
    </div>)}</dl>;
}

export function DollarAllocation({ children }: { children: ReactNode }) {
  const colors = ['bg-sun', 'bg-mint', 'bg-coral'];
  return <section className="section-space print-grain paper-grid relative bg-surface">
    <TornEdge /><TornEdge bottom />
    <div className="wrap relative grid items-center gap-7 md:grid-cols-[1fr_28%]">
      <div>{children}
        <div className="mt-7 flex h-13 border-2 border-dark-ink shadow-[4px_4px_0_var(--art-plum)]" aria-hidden="true">
          {allocation.map(({ id, cents }, index) => <div key={id} className={`${colors[index]} border-r border-dark-ink last:border-r-0`} style={{ width: `${cents}%` }} />)}
        </div>
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          {allocation.map(({ id, label, cents }, index) => <div className="flex flex-col-reverse" key={id}>
            <dt className="mt-1 flex items-center gap-2 font-bold"><span aria-hidden="true" className={`size-3 border border-dark-ink ${colors[index]}`} />{label}</dt>
            <dd className="overprint font-display text-3xl">{cents}¢</dd>
          </div>)}
        </dl>
      </div>
      <CoinStack className="mx-auto w-full max-w-55" />
    </div>
  </section>;
}

export function StorySlip({ story, featured = false }: { story: typeof stories[number]; featured?: boolean }) {
  const program = programById[story.programId];
  return <figure className={`quote-slip print-grain p-6 md:p-8 ${featured ? 'md:-rotate-2' : 'even:md:rotate-2 odd:md:-rotate-1'}`}>
    <blockquote className={`font-note leading-[1.65] text-accent-ink ${featured ? 'text-[clamp(1.5rem,3.3vw,2.7rem)]' : 'text-lg lg:text-xl'}`}>“{story.quote}”</blockquote>
    <figcaption className="mt-4">
      <p className="font-black">{story.name} <span className="font-normal text-muted">· {program.name}</span></p>
      <p className="mt-2">{story.story}</p>
    </figcaption>
  </figure>;
}

export function FeaturedStory({ children }: { children: ReactNode }) {
  const story = stories.find(item => item.featured)!;
  return <section className="section-space bg-bg">
    <div className="wrap grid items-center gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-12">
      <div>{children}<ProgramArt icon={programById[story.programId].icon} className="w-full max-w-90" /></div>
      <StorySlip story={story} featured />
    </div>
  </section>;
}
