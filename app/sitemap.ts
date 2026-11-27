import type { MetadataRoute } from "next";
import { missions } from "@/data/missions";
import { siteConfig } from "@/lib/metadata";

const baseUrl = siteConfig.url;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/realisations`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/notre-approche`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    ...missions.map((m) => ({ url: `${baseUrl}/nos-missions/${m.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${baseUrl}/a-propos`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
