import type { ReactNode } from 'react';
import { business, hub } from '../content/business';
import { site } from '../lib/site';
import { JamstacksSupportForm } from './jamstacks-support-form';
import { HalftoneBand, InkIcon, PaperClip, Staple } from './print-art';
import { HubDetails, PublicContact } from './volunteer-hub';

type Copy = { children: ReactNode };

export function ContactSpread({ children }: Copy) {
  return <div className="print-grain relative bg-bg py-10 md:py-18">
    <HalftoneBand />
    <div className="wrap relative grid items-start gap-9 lg:grid-cols-[1.15fr_.85fr] lg:gap-13">{children}</div>
  </div>;
}

export function ContactLetter({ children, fallback }: Copy & { fallback: ReactNode }) {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <section aria-labelledby="letter-heading" className="print-grain relative border border-line bg-raised px-5 py-8 shadow-[5px_6px_0_var(--line)] sm:px-8 sm:py-11">
    <Staple />{children}
    <div className="mt-6 border-t border-dashed border-line pt-5">
      {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} /> : fallback}
    </div>
  </section>;
}

export function LetterHeading({ children }: Copy) {
  return <h2 id="letter-heading" className="section-title">{children}</h2>;
}

export function EmailFallback({ children }: Copy) {
  return <div>
    <h3 className="text-xl">{children}</h3>
    <a href={`mailto:${business.email}`} className="text-link mt-3 inline-block wrap-anywhere">{business.email}</a>
  </div>;
}

export function ContactCards({ children }: Copy) {
  return <section aria-labelledby="contact-heading" className="print-grain relative border border-line bg-surface p-5 shadow-[4px_5px_0_var(--line),8px_9px_0_var(--raised)] sm:p-7">
    <PaperClip />{children}
    <div className={`mt-5 flex items-start gap-3 ${hub || business.hours.length ? 'mb-5 border-b border-line pb-5' : ''}`}>
      <InkIcon name="envelope" className="mt-1 size-6 shrink-0 text-accent-ink" /><PublicContact copy />
    </div>
    <HubDetails map />
  </section>;
}

export function ContactHeading({ children }: Copy) {
  return <h2 id="contact-heading" className="text-2xl">{children}</h2>;
}

export function MessageTips({ children, title }: Copy & { title: ReactNode }) {
  return <div className="mt-7 border-l-2 border-dashed border-accent-ink pl-4">
    <h3 className="font-note text-lg text-accent-ink">{title}</h3>
    <ul className="mt-3 list-disc space-y-2 pl-5">{children}</ul>
  </div>;
}
