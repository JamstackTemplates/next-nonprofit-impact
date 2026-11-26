import { business } from '../content/business';
import { HubAddress, HubHours, PublicContact } from './volunteer-hub';
import { HalftoneBand, RooflineEdge } from './print-art';
import { navigation, Wordmark } from './site-header';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="night-band print-grain relative py-12 md:py-16">
    <RooflineEdge /><HalftoneBand />
    <div className="wrap relative">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_.75fr_1.2fr_1fr]">
        <div><Wordmark /></div>
        <nav aria-label="Footer" className="grid content-start gap-1.5 font-bold">
          <SiteLink href="/">Home</SiteLink>
          {navigation.map(([href, label]) => <SiteLink key={href} href={href}>{label}</SiteLink>)}
        </nav>
        <div><p className="eyebrow mb-2 text-sun">Volunteer Hub</p><HubAddress /><PublicContact className="mt-3" /></div>
        <div><p className="eyebrow mb-2 text-sun">Hub hours</p><HubHours /></div>
      </div>
      <p className="mt-9 border-t border-night-rule pt-5 text-sm">{business.demoNotice}</p>
    </div>
  </footer>;
}
