import { business, hubAddress, phoneHref } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { CopyEmail } from './copy-email';
import { GoogleMap } from './google-map';
import { OpenBadge } from './open-badge';
import { InkIcon } from './print-art';
import { TimeZoneNote } from './time-zone-note';

export function HubAddress({ name = false }: { name?: boolean }) {
  const { hub } = business;
  return <address>{name ? <><strong>{hub.name}</strong><br /></> : null}
    {hub.floor}, {hub.street}<br />{hub.city}, {hub.region} {hub.zip}</address>;
}

export function PublicContact({ className = '', copy = false }: { className?: string; copy?: boolean }) {
  return <div className={`grid justify-items-start gap-1 ${className}`}>
    <a className="wrap-anywhere font-bold underline" href={`mailto:${business.email}`}>{business.email}</a>
    <a className="font-bold underline" href={phoneHref}>{business.phone}</a>
    {copy ? <div className="mt-2"><CopyEmail email={business.email} /></div> : null}
  </div>;
}

export function HubHours() {
  const grouped: { first: string; last: string; time: string }[] = [];
  for (const { day, opens, closes } of business.hub.hours) {
    const time = opens && closes ? `${opens}–${closes}` : 'Closed';
    const previous = grouped.at(-1);
    if (previous?.time === time) previous.last = day;
    else grouped.push({ first: day, last: day, time });
  }
  return <dl className="grid gap-1">{grouped.map(({ first, last, time }) => <div key={first} className="flex flex-wrap justify-between gap-x-3">
    <dt>{first === last ? first : `${first.slice(0, 3)}–${last.slice(0, 3)}`}</dt><dd>{time}</dd>
  </div>)}</dl>;
}

export function HubDetails({ map = false, dark = false }: { map?: boolean; dark?: boolean }) {
  return <div className="grid gap-5">
    <div className="flex items-start gap-3">
      <InkIcon name="pin" className="size-6 shrink-0" />
      <div><HubAddress name /><p className="mt-1">{business.hub.directions}</p>
        <a href={mapDirectionsUrl(hubAddress)} className="mt-2 inline-block font-black underline">Get directions</a>
      </div>
    </div>
    <div className="border-t border-current/25 pt-4">
      <div className="mb-2 flex flex-wrap items-center gap-2"><InkIcon name="clock" /><strong>Hub hours</strong><OpenBadge hours={business.hub.hours} /></div>
      <HubHours /><TimeZoneNote className={dark ? 'text-night-text' : 'text-muted'} />
    </div>
    {map ? <GoogleMap address={hubAddress} title={`Map to the ${business.hub.name}`} className="border border-line" /> : null}
  </div>;
}
