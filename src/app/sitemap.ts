import type { MetadataRoute } from "next";
import { canonicalUrl, sitemapRoutes } from "@/lib/route-registry";
import { sampleReports } from "@/lib/sample-reports";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = sitemapRoutes
    // The samples index only goes live once it has samples to show.
    .filter((route) => route.id !== "sampleReports" || sampleReports.length > 0)
    .map((route) => ({
      url: canonicalUrl(route.path),
      lastModified: new Date(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    }));
  const samples = sampleReports.map((s) => ({
    url: canonicalUrl(`/sample-reports/${s.slug}/`),
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...pages, ...samples];
}
