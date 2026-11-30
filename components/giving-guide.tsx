import type { ReactNode } from 'react';
import { business, hub } from '../content/business';
import { site } from '../lib/site';
import { faq, ways } from '../content/giving';
import { InkIcon, PaperClip } from './print-art';
import { TextAction } from './print-layout';
import { HubAddress } from './volunteer-hub';

export function WaysToGive({ children }: { children: ReactNode }) {
  return <section className="section-space bg-bg"><div className="wrap grid items-start gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-13">
    <div>{children}</div>
    <ol className="print-grain relative border border-line bg-raised shadow-[5px_5px_0_var(--line)]">
      <PaperClip />
      {ways.map(({ id, title, how, action }, index) => <li key={id} className="flex gap-3 border-b border-line px-4 py-5 last:border-b-0 sm:gap-5 sm:px-7">
        <span aria-hidden="true" className="font-display text-lg text-accent-ink">{String(index + 1).padStart(2, '0')}</span>
        <InkIcon className="mt-0.5 size-5 shrink-0 text-accent-ink" name={action === 'mail' ? 'envelope' : action === 'dropoff' ? 'basket' : 'heart'} />
        <div className="min-w-0"><h3 className="text-lg">{title}</h3>
          <p className="mt-2">{action === 'mail'
            ? hub ? `${how} ${site.name} and mail it to:` : 'Contact us for mailing instructions.'
            : how}</p>
          {action === 'mail' && hub && <div className="mt-2"><HubAddress name /></div>}
          {action === 'dropoff' && hub && <div className="mt-2">
            <TextAction href="/volunteer/#hub-hours">{business.hours.length ? 'See hub hours' : 'See hub details'}</TextAction>
          </div>}
          {(action === 'contact' || !hub) && <div className="mt-2"><TextAction href="/contact/">Send an enquiry</TextAction></div>}
        </div>
      </li>)}
    </ol>
  </div></section>;
}

export function GivingFaq({ children }: { children: ReactNode }) {
  return <section className="section-space bg-bg"><div className="wrap">
    {children}
    <div className="print-grain relative mt-7 max-w-3xl border border-line bg-raised p-4 shadow-[5px_5px_0_var(--line)] sm:p-7">
      <span aria-hidden="true" className="absolute right-0 top-0 size-5 border-b border-l border-line bg-surface [clip-path:polygon(0_0,100%_100%,0_100%)]" />
      {faq.map(({ id, question, answer }) => <details key={id} className="group border-b border-dashed border-line last:border-b-0">
        <summary className="flex min-h-13 list-none items-center justify-between gap-4 py-3 font-black marker:content-none">{question}<span aria-hidden="true" className="shrink-0 text-xl text-accent-ink group-open:rotate-45">+</span></summary>
        <p className="pb-4 text-muted">{answer}</p>
      </details>)}
    </div>
  </div></section>;
}
