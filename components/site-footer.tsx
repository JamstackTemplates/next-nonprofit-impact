import { business, hub } from '../content/business';
import { TimeZoneNote } from './time-zone-note';
import { HubAddress, HubHours, PublicContact } from './volunteer-hub';
import { HalftoneBand, RooflineEdge } from './print-art';
import { navigation, Wordmark } from './site-header';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="night-band print-grain relative py-12 md:py-16">
    <RooflineEdge /><HalftoneBand />
    <div className="wrap relative">
      <div className={`grid gap-8 sm:grid-cols-2 ${business.hours.length ? 'lg:grid-cols-[1fr_.75fr_1.2fr_1fr]' : 'lg:grid-cols-3'}`}>
        <div><Wordmark /></div>
        <nav aria-label="Footer" className="grid content-start gap-1.5 font-bold">
          <SiteLink href="/">Home</SiteLink>
          {navigation.map(([href, label]) => <SiteLink key={href} href={href}>{label}</SiteLink>)}
        </nav>
        <div><p className="eyebrow mb-2 text-sun">{hub ? 'Volunteer Hub' : 'Contact'}</p><HubAddress /><PublicContact className={hub ? 'mt-3' : ''} /></div>
        {business.hours.length > 0 && <div>
          <p className="eyebrow mb-2 text-sun">{hub ? 'Hub hours' : 'Office hours'}</p>
          <HubHours /><TimeZoneNote className="text-night-text" />
        </div>}
      </div>
      <p className="mt-9 border-t border-night-rule pt-5 text-sm">This site includes sample programs, figures and stories.</p>
    </div>
  </footer>;
}
