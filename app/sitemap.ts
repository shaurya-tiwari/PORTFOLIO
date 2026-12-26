import { MetadataRoute } from "next";

const BASE_URL = "https://shauryatiwari.is-a.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/artworks`,
      lastModified: "2026-12-27",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/articles`,
      lastModified: "2026-12-27",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
