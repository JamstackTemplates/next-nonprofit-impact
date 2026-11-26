'use client';

import { useEffect, useState } from 'react';
import { orientations } from '../content/volunteer';
import { orientationDate, upcomingOrientations } from '../lib/orientations';
import { site } from '../lib/site';
import { InkIcon } from './print-art';

function useOrientationDates() {
  const [dates, setDates] = useState<typeof orientations | null>(null);
  useEffect(() => {
    if (!site.timeZone) return;
    const update = () => setDates(upcomingOrientations(new Date(), site.timeZone));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  return dates;
}

export function NextOrientation() {
  const dates = useOrientationDates();
  const next = dates?.[0];
  if (!dates) return <p>Orientation dates are listed on the volunteer page.</p>;
  if (!next) return <p>Ask the hub about the next orientation.</p>;
  return <p>Next orientation: <time className="font-black" dateTime={next.date}>{orientationDate(next.date)}</time></p>;
}

export function OrientationDates() {
  const dates = useOrientationDates() ?? orientations;
  if (!dates.length) return <p className="mt-5">Ask the hub about the next orientation.</p>;
  return <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {dates.map(({ id, date, start, end }) => <li key={id} className="relative border border-line bg-raised px-4 py-4 shadow-[3px_3px_0_var(--line)]">
      <InkIcon name="calendar" className="mb-3 size-6 text-accent-ink" />
      <time className="block font-black" dateTime={date}>{orientationDate(date)}</time>
      <p className="mt-1 border-t border-dashed border-line pt-1 text-muted">{start}–{end}</p>
    </li>)}
  </ul>;
}
