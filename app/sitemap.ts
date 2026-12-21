import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { sortedPosts } from "@/lib/dispatch";

export const revalidate = 3600;

// Shop, product, shipping and returns pages live in the Square store now
// (next.config.mjs redirects), so they are not listed here.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/lookbook`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${SITE_URL}/bluegrass-dispatch`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...sortedPosts().map((p) => ({
      url: `${SITE_URL}/bluegrass-dispatch/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    { url: `${SITE_URL}/your-tucky`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
