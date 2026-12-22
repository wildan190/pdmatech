import { NextResponse } from 'next/server';
import { i18n } from '@/i18n.config';
import clientPromise from '@/lib/mongodb';

export const revalidate = 3600;

const BASE_URL = 'https://mpnsolutions.my.id';

const staticRoutes: Array<{
  path: string;
  priority: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
}> = [
  { path: '', priority: '1.0', changefreq: 'daily' },
  { path: '/industries', priority: '0.9', changefreq: 'weekly' },
  { path: '/how-we-work', priority: '0.9', changefreq: 'monthly' },
  { path: '/ict-solutions/iot', priority: '0.9', changefreq: 'monthly' },
  { path: '/ict-solutions/enterprise', priority: '0.9', changefreq: 'monthly' },
  { path: '/ict-solutions/umkm', priority: '0.9', changefreq: 'monthly' },
  { path: '/ict-solutions/web', priority: '0.9', changefreq: 'monthly' },
  { path: '/insight/use-case', priority: '0.9', changefreq: 'weekly' },
  { path: '/about/company', priority: '0.8', changefreq: 'monthly' },
  { path: '/about/people', priority: '0.8', changefreq: 'monthly' },
  { path: '/about/privacy', priority: '0.5', changefreq: 'yearly' },
  { path: '/career', priority: '0.8', changefreq: 'weekly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/insight/news', priority: '0.8', changefreq: 'daily' },
  { path: '/insight/article', priority: '0.8', changefreq: 'daily' },
  { path: '/insight/brochure', priority: '0.7', changefreq: 'monthly' },
  { path: '/investor', priority: '0.7', changefreq: 'monthly' },
  { path: '/program/website-1jt', priority: '0.7', changefreq: 'monthly' },
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function getDynamicContentEntries(nowIso: string) {
  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [];
  try {
    const client = await clientPromise;
    const db = client.db('mpn_cms');

    const [articles, news] = await Promise.all([
      db.collection<{ slug?: string; lang?: string; date?: string }>('articles')
        .find({}, { projection: { slug: 1, lang: 1, date: 1 } })
        .limit(100)
        .toArray(),
      db.collection<{ slug?: string; lang?: string; date?: string }>('news')
        .find({}, { projection: { slug: 1, lang: 1, date: 1 } })
        .limit(100)
        .toArray(),
    ]);

    for (const item of articles) {
      if (item.slug && item.lang) {
        entries.push({
          loc: `${BASE_URL}/${item.lang}/insight/article/${encodeURIComponent(item.slug)}`,
          lastmod: item.date ? new Date(item.date).toISOString() : nowIso,
          changefreq: 'weekly',
          priority: '0.7',
        });
      }
    }

    for (const item of news) {
      if (item.slug && item.lang) {
        entries.push({
          loc: `${BASE_URL}/${item.lang}/insight/news/${encodeURIComponent(item.slug)}`,
          lastmod: item.date ? new Date(item.date).toISOString() : nowIso,
          changefreq: 'weekly',
          priority: '0.7',
        });
      }
    }
  } catch {
    // Gracefully skip dynamic CMS entries if MongoDB is unavailable during static build
  }
  return entries;
}

export async function GET() {
  const nowIso = new Date().toISOString();
  const locales = i18n?.locales || ['id', 'en', 'zh'];
  const urlBlocks: string[] = [];

  for (const route of staticRoutes) {
    const alternateLinks = locales
      .map((l) => {
        const href = `${BASE_URL}/${l}${route.path}`;
        return `    <xhtml:link rel="alternate" hreflang="${l}" href="${escapeXml(href)}" />`;
      })
      .concat(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${BASE_URL}/id${route.path}`)}" />`
      )
      .join('\n');

    for (const locale of locales) {
      const loc = `${BASE_URL}/${locale}${route.path}`;
      urlBlocks.push(
        `  <url>\n` +
          `    <loc>${escapeXml(loc)}</loc>\n` +
          `${alternateLinks}\n` +
          `    <lastmod>${nowIso}</lastmod>\n` +
          `    <changefreq>${route.changefreq}</changefreq>\n` +
          `    <priority>${route.priority}</priority>\n` +
          `  </url>`
      );
    }
  }

  const dynamicEntries = await getDynamicContentEntries(nowIso);
  for (const entry of dynamicEntries) {
    urlBlocks.push(
      `  <url>\n` +
        `    <loc>${escapeXml(entry.loc)}</loc>\n` +
        `    <lastmod>${entry.lastmod}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`
    );
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
    `        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    `${urlBlocks.join('\n')}\n` +
    `</urlset>\n`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
