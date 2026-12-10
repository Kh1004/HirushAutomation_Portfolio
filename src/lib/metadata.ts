import type { Metadata } from 'next';
import { site } from '@/data/site';

/* Per-page title, description and canonical, so pages do not inherit the home page's. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  const url = `${site.url}${path}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      type: 'website',
      images: ['/assets/images/brand/og-image.png'],
    },
  };
}
