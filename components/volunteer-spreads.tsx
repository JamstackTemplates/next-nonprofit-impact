import type { ReactNode } from 'react';
import { business, hub } from '../content/business';
import { OrientationDates } from './orientation-dates';
import { HalftoneBand, InkIcon, TornEdge } from './print-art';
import { TimeZoneNote } from './time-zone-note';
import { HubDetails } from './volunteer-hub';

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">{children}</ol>;
}

export function Step({ number, icon, title, children }: {
  number: number; icon: 'hand' | 'calendar' | 'heart'; title: ReactNode; children: ReactNode;
}) {
  return <li className="border-t-2 border-dashed border-line pt-4">
    <div className="mb-3 flex items-center gap-3 text-accent-ink"><span aria-hidden="true" className="font-display text-3xl">{number}</span><InkIcon name={icon} /></div>
    <h3 className="text-xl">{title}</h3><p className="mt-2">{children}</p>
  </li>;
}

export function OrientationSpread({ children }: { children: ReactNode }) {
  return <section id="orientation" className="section-space bg-bg"><div className="wrap">
    {children}<OrientationDates /><TimeZoneNote />
  </div></section>;
}

export function HubBand({ children }: { children: ReactNode }) {
  return <section id="hub-hours" className="night-band print-grain relative py-12 md:py-18">
    <TornEdge /><HalftoneBand />
    <div className={`wrap relative grid gap-8 ${hub || business.hours.length ? 'md:grid-cols-2 md:gap-13' : ''}`}>
      <div>{children}</div><HubDetails dark />
    </div>
  </section>;
}
