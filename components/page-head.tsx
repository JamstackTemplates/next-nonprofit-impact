import type { ReactNode } from 'react';
import { HalftoneBand, InkSwatches, RegistrationMarks, TornEdge } from './print-art';

export function PageHead({ children, art }: { children: ReactNode; art: ReactNode }) {
  return <header className="report-cover print-grain paper-grid relative bg-surface pt-10 pb-11 md:pt-15 md:pb-15">
    <HalftoneBand />
    <RegistrationMarks className="text-accent-ink" />
    <div className="wrap relative grid items-center gap-4 md:grid-cols-[1fr_32%] md:gap-10">
      <div>{children}</div>
      <div className="report-cover-art absolute right-0 -top-1 w-14 md:static md:ml-auto md:w-full md:max-w-[21rem]">{art}</div>
    </div>
    <TornEdge bottom />
  </header>;
}

export function Issue({ children }: { children: ReactNode }) {
  return <p className="eyebrow mb-4 flex flex-wrap items-center gap-2.5 text-accent-ink"><InkSwatches /><span>{children}</span></p>;
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="overprint max-w-[17ch] text-[clamp(2.2rem,6.5vw,5.6rem)] tracking-[-.045em]">{children}</h1>;
}

export function Lede({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-[39rem] text-[clamp(1.05rem,1.75vw,1.26rem)] text-muted">{children}</p>;
}
