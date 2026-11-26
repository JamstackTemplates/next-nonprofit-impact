import type { ReactNode } from 'react';
import { HalftoneBand, InkIcon, RooflineEdge, StampEdge, TornEdge } from './print-art';
import { SiteLink } from './site-link';

type Copy = { children: ReactNode };

export function Heading({ children }: Copy) { return <h2 className="section-title">{children}</h2>; }
export function Note({ children }: Copy) { return <p className="mb-2 font-note text-base text-accent-ink md:text-lg">{children}</p>; }
export function Paragraph({ children }: Copy) { return <p className="mt-4 max-w-(--measure) text-lg">{children}</p>; }
export function Action({ children, href, quiet = false, paper = false }: Copy & { href: string; quiet?: boolean; paper?: boolean }) {
  return <SiteLink href={href} className={quiet ? 'button button-quiet' : paper ? 'button button-paper' : 'button'}>{children}</SiteLink>;
}
export function TextAction({ children, href }: Copy & { href: string }) {
  return <SiteLink href={href} className="editorial-link">{children}<InkIcon name="arrow" className="size-5" /></SiteLink>;
}
export function Spread({ children, tone = 'bg', edge, grid = false }: Copy & { tone?: 'bg' | 'surface'; edge?: 'torn' | 'stamp' | 'roofline'; grid?: boolean }) {
  return <section className={`section-space print-grain relative ${tone === 'surface' ? 'bg-surface' : 'bg-bg'}${grid ? ' paper-grid' : ''}`}>
    {edge === 'torn' ? <TornEdge /> : edge === 'stamp' ? <StampEdge /> : edge === 'roofline' ? <RooflineEdge /> : null}
    <div className="wrap relative">{children}</div>
  </section>;
}
export function ClosingBand({ children, tone = 'plum' }: Copy & { tone?: 'plum' | 'mint' }) {
  return <section className={`print-grain relative py-14 md:py-21 ${tone === 'plum' ? 'ink-band' : 'bg-mint text-dark-ink [--focus:#2A2230]'}`}>
    <TornEdge /><HalftoneBand />
    <div className="wrap relative flex flex-wrap items-center justify-between gap-7">{children}</div>
  </section>;
}
