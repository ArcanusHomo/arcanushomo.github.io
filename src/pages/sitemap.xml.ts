import type { APIRoute } from 'astro';
import { products } from '../data/site';

const base = 'https://www.phoand.com';

const pages = [
  '/',
  '/products/',
  '/technology/',
  '/about/',
  '/service/',
  '/contact/',
  '/privacy/',
  '/terms/',
  ...products.map((p) => `/products/${p.slug}/`),
];

export const GET: APIRoute = () => {
  const urls = pages
    .map((p) => `  <url><loc>${base}${p}</loc><changefreq>monthly</changefreq><priority>${p === '/' ? '1.0' : '0.7'}</priority></url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
