import type { MetadataRoute } from "next";
import { getCms } from "@/lib/cms";

const LAST_MODIFIED = new Date("2026-11-11T00:00:00Z");
const LOCALES = ["zh", "en"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, artworks, artists, courses, news, exhibitions, tours } = await getCms();
  const staticPaths: { path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, frequency: "weekly" },
    { path: "/collection", priority: 0.9, frequency: "weekly" },
    { path: "/artists", priority: 0.8, frequency: "monthly" },
    { path: "/courses", priority: 0.9, frequency: "weekly" },
    { path: "/exhibitions", priority: 0.8, frequency: "weekly" },
    { path: "/news", priority: 0.7, frequency: "weekly" },
    { path: "/gallery", priority: 0.7, frequency: "monthly" },
    { path: "/about", priority: 0.6, frequency: "yearly" },
    { path: "/contact", priority: 0.6, frequency: "yearly" },
  ];

  const dynamicPaths: string[] = [
    ...artworks.map((item) => `/collection/${item.slug}`),
    ...artists.map((item) => `/artists/${item.slug}`),
    ...courses.flatMap((item) => [
      `/courses/${item.slug}`,
      `/courses/${item.slug}/enroll`,
    ]),
    ...news.map((item) => `/news/${item.slug}`),
    ...exhibitions.map((item) => `/exhibitions/${item.slug}`),
    ...tours.map((item) => `/gallery/${item.slug}`),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const { path, priority, frequency } of staticPaths) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: frequency,
        priority,
        alternates: {
          languages: {
            "zh-Hans": `${site.url}/zh${path}`,
            en: `${site.url}/en${path}`,
          },
        },
      });
    }
  }

  for (const path of dynamicPaths) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${site.url}/${locale}${path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            "zh-Hans": `${site.url}/zh${path}`,
            en: `${site.url}/en${path}`,
          },
        },
      });
    }
  }

  return entries;
}
