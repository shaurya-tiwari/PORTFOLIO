import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: 'https://shauryatiwari.is-a.dev/sitemap.xml',
    host: 'https://shauryatiwari.is-a.dev',
  };
}
