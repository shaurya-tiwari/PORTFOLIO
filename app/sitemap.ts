import { MetadataRoute } from 'next';

const BASE_URL = 'https://shauryatiwari.is-a.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      // Only the root URL — Google ignores #hash fragment URLs (they are treated as the same page)
      url: BASE_URL,
      // Fixed date — prevents unnecessary re-crawl churn on every build.
      // Update this manually when you make real content changes.
      lastModified: '2026-12-27',
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
