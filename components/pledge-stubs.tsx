'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { levels } from '../content/giving';
import { formatCount } from '../content/impact';
import { programById } from '../content/programs';
import { SiteLink } from './site-link';

export function PledgeStubs({ interactive = false, limit, children, action, selectedAction }: {
  interactive?: boolean;
  limit?: number;
  children?: ReactNode;
  action?: string;
  selectedAction?: string;
}) {
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  useEffect(() => { if (interactive) setReady(true); }, [interactive]);
  const choices = levels.slice(0, limit ?? levels.length);
  const selectedLevel = choices.find(level => level.id === selected);
  return <>
    <ul className={`mt-7 grid gap-5 sm:grid-cols-2 ${interactive ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {choices.map(level => {
        const content = <>
          <span className="pledge-price overprint flex items-center px-4 font-display text-[clamp(2rem,4.4vw,3.65rem)] tracking-tighter">${formatCount(level.amount)}</span>
          <span className="block px-4 pt-4 pb-5">
            <span className="program-tab text-sm" data-spot={programById[level.programId].accent}>{programById[level.programId].name}</span>
            <span className="pledge-provides mt-2 block font-bold">{level.provides}</span>
          </span>
        </>;
        return <li key={level.id} className={interactive ? '' : 'lg:first:rotate-[-2deg] lg:last:rotate-2'}>
          {ready ? <button className="pledge-stub w-full" type="button" aria-pressed={selected === level.id}
            onClick={() => setSelected(current => current === level.id ? null : level.id)}>{content}</button>
            : <div className="pledge-stub">{content}</div>}
        </li>;
      })}
    </ul>
    {action ? <div className="mt-7" aria-live="polite">
      <SiteLink href="/contact/" className="button">{selectedLevel && selectedAction
        ? `${selectedAction.replace('{amount}', `$${formatCount(selectedLevel.amount)}`)}` : action}</SiteLink>
    </div> : null}
    {children}
  </>;
}
