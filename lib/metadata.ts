import type { Metadata } from 'next';
import { introduction } from '../content/business';
import { absoluteUrl } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title?: string, description = site.description || introduction): Metadata {
  const url = absoluteUrl(path);
  const image = site.url ? `${site.url}/og.png` : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'website', siteName: site.name, title: title ? `${title} — ${site.name}` : site.name,
      description, url, images: image ? [{ url: image, width: 1200, height: 630, alt: 'Risograph illustration of neighbourhood volunteers' }] : undefined,
    },
    twitter: image ? { card: 'summary_large_image', images: [image] } : { card: 'summary' },
  };
}
