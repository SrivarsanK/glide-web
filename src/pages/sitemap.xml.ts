import type { APIRoute } from 'astro';

const SITE = 'https://www.glidesrc.com';

interface SitemapEntry {
  path: string;
  lastmod: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

const URLS: SitemapEntry[] = [
  { path: '/', lastmod: '2026-12-18', changefreq: 'weekly', priority: '1.0' },
  { path: '/install', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/docs', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/vs', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/vs/onlook', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/vs/figma', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/vs/ai-builders', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.9' },
  { path: '/for/claude-code-mcp', lastmod: '2026-12-18', changefreq: 'weekly', priority: '0.9' },
  { path: '/docs/workspace', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/editing', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/agents', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.8' },
  { path: '/docs/configuration', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.8' },
  { path: '/docs/troubleshooting', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.8' },
  { path: '/faq', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.8' },
  { path: '/about', lastmod: '2026-12-27', changefreq: 'monthly', priority: '0.8' },
  { path: '/contributors', lastmod: '2026-12-27', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', lastmod: '2026-12-13', changefreq: 'monthly', priority: '0.7' },
];

export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${URLS.map(
  (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
