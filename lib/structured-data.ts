import { business, hub, introduction, serviceArea } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const address = hub ? {
    '@type': 'PostalAddress',
    streetAddress: hub.street,
    addressLocality: hub.city,
    ...(hub.region ? { addressRegion: hub.region } : {}),
    ...(hub.postcode ? { postalCode: hub.postcode } : {}),
    addressCountry: hub.country,
  } : null;
  const openingHoursSpecification = business.hours.filter(entry => entry.opens && entry.closes).map(entry => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: `https://schema.org/${entry.day}`,
    opens: entry.opens,
    closes: entry.closes,
  }));

  return {
    '@context': 'https://schema.org', '@type': 'NGO',
    name: site.name, description: site.description || introduction, email: business.email,
    ...(business.phoneNumber ? { telephone: business.phoneNumber } : {}),
    ...(url ? { url } : {}),
    ...(address ? { address } : {}),
    ...(serviceArea ? { areaServed: serviceArea } : {}),
    ...(address || openingHoursSpecification.length ? {
      location: {
        '@type': 'Place',
        name: 'Volunteer Hub',
        ...(address ? { address } : {}),
        ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
      },
    } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
