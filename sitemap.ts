import type { MetadataRoute } from "next";
import { baseUrl, landingSlugs, languages, serviceSlugs } from "@/lib/site-content";

const staticRoutes = [
  "",
  "/services",
  "/company-registration",
  "/pricing",
  "/residence-permits",
  "/international-business",
  "/documents",
  "/risk-monitor",
  "/about",
  "/team",
  "/cases",
  "/testimonials",
  "/faq",
  "/blog",
  "/contacts",
  "/accounting-services",
  "/tax-consulting",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [];

  for (const lang of languages) {
    for (const route of staticRoutes) {
      urls.push({
        url: `${baseUrl}/${lang}${route}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: route === "" ? 1 : 0.8,
      });
    }

    for (const slug of serviceSlugs) {
      urls.push({
        url: `${baseUrl}/${lang}/services/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    for (const slug of landingSlugs) {
      urls.push({
        url: `${baseUrl}/${lang}/landing/${slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }
  }

  return urls;
}
