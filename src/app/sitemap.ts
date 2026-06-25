import type { MetadataRoute } from "next";

const baseUrl = "https://qosqoit.com";
const locales = ["en", "es", "de"];

const routes = [
  "",
  "/managed-it",
  "/certified-erasure",
  "/about-us",
  "/blog",
  "how-we-help",
  "systems-and-infrastructures"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    for (const locale of locales) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
  }

  return entries;
}