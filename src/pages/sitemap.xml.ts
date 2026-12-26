/** Every public page, for search engines. New agents, tools and sets are added by themselves. */
import type { APIRoute } from 'astro';
import { digestHref, getDigests, getItems, getSets, setHref } from '../lib/library';

export const GET: APIRoute = async ({ site }) => {
  const [items, sets, digests] = await Promise.all([getItems(), getSets(), getDigests()]);
  const paths = [
    ...['/', '/sets/', '/agents/', '/tools/', '/digest/'],
    ...[...sets.map(setHref), ...items.map((item) => item.href), ...digests.map(digestHref)],
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
