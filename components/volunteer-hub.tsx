import { business, hub, hubDirections } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { CopyEmail } from './copy-email';
import { GoogleMap } from './google-map';
import { OpenBadge } from './open-badge';
import { InkIcon } from './print-art';
import { TimeZoneNote } from './time-zone-note';

export function HubAddress({ name = false }: { name?: boolean }) {
  if (!hub) return null;
  return <address className="wrap-anywhere">
    {name && <><strong>Volunteer Hub</strong><br /></>}
    {hub.street}<br />{hub.localityLine}
    {hub.countryName && <><br />{hub.countryName}</>}
  </address>;
}

export function PublicContact({ className = '', copy = false }: { className?: string; copy?: boolean }) {
  return <div className={`grid justify-items-start gap-1 ${className}`}>
    <a className="wrap-anywhere font-bold underline" href={`mailto:${business.email}`}>{business.email}</a>
    {business.phone && <a className="font-bold underline" href={`tel:${business.phoneNumber}`}>{business.phone}</a>}
    {copy ? <div className="mt-2"><CopyEmail email={business.email} /></div> : null}
  </div>;
}

export function HubHours() {
  const grouped: { first: string; last: string; time: string }[] = [];
  for (const { day, opens, closes } of business.hours) {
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
  if (!hub && !business.hours.length) return null;

  return <div className="grid gap-5">
    {hub && <div className="flex items-start gap-3">
      <InkIcon name="pin" className="size-6 shrink-0" />
      <div>
        <HubAddress name />
        {hubDirections && <p className="mt-1">{hubDirections}</p>}
        <a href={mapDirectionsUrl(hub.mapAddress)} className="mt-2 inline-block font-black underline">Get directions</a>
      </div>
    </div>}
    {business.hours.length > 0 && <div className={hub ? 'border-t border-current/25 pt-4' : undefined}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <InkIcon name="clock" /><strong>{hub ? 'Hub hours' : 'Office hours'}</strong><OpenBadge hours={business.hours} />
      </div>
      <HubHours /><TimeZoneNote className={dark ? 'text-night-text' : 'text-muted'} />
    </div>}
    {map && hub && <GoogleMap address={hub.mapAddress} title="Map to the Volunteer Hub" className="border border-line" />}
  </div>;
}
