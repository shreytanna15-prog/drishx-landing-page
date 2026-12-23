import type { MetadataRoute } from "next"

const BASE_URL = "https://www.drishx.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23T00:00:00.000Z")

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ]
}
