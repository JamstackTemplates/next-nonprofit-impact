import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { hub } = business;
  const address = {
    '@type': 'PostalAddress',
    streetAddress: `${hub.floor}, ${hub.street}`,
    addressLocality: hub.city,
    addressRegion: hub.region,
    postalCode: hub.zip,
    addressCountry: hub.country,
  };
  return {
    '@context': 'https://schema.org', '@type': 'NGO',
    name: business.name, description: business.description, email: business.email,
    telephone: business.phone, ...(url ? { url } : {}), address,
    areaServed: { '@type': 'City', name: `${hub.city}, ${hub.region}` },
    location: {
      '@type': 'Place',
      name: hub.name,
      address,
      openingHoursSpecification: hub.hours.filter(entry => entry.opens && entry.closes).map(entry => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${entry.day}`,
        opens: entry.opens,
        closes: entry.closes,
      })),
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
