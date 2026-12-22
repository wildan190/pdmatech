import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://mpnsolutions.my.id';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/cms', '/api'],
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-Web', 'PerplexityBot'],
        allow: '/',
        disallow: ['/cms', '/api'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
