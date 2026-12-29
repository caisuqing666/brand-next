import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getSiteUrlByHost } from '../lib/siteConfig';
import { chapters } from '../lib/novel';
import { getAllNodes } from '../lib/garden';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const base = getSiteUrlByHost(h.get('x-forwarded-host') ?? h.get('host'), h.get('x-forwarded-proto'));
  return [
    '', '/novel', ...chapters().map(ch => ch.url), '/walks', '/films', '/about',
    '/archive', '/garden', '/practice', '/garden/notes',
    ...getAllNodes().map(node => '/garden/seed/' + node.slug),
  ].map(path => ({ url: base + path }));
}
