import type { MetadataRoute } from "next";
import { BUSINESS } from "@/lib/business";
import { SERVICES } from "@/lib/services";
import { AREAS } from "@/lib/areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BUSINESS.siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BUSINESS.siteUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BUSINESS.siteUrl}/areas`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BUSINESS.siteUrl}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BUSINESS.siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BUSINESS.siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BUSINESS.siteUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    {
      url: `${BUSINESS.siteUrl}/blog/cost-to-paint-house-sydney-2026`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BUSINESS.siteUrl}/blog/benefits-of-premium-paint`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BUSINESS.siteUrl}/blog/commercial-vs-residential`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BUSINESS.siteUrl}/blog/welcome-to-pm-painting`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${BUSINESS.siteUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const areaRoutes: MetadataRoute.Sitemap = AREAS.map((area) => ({
    url: `${BUSINESS.siteUrl}/areas/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaRoutes];
}
