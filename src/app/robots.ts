import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/en/health-check", "/es/health-check", "/de/health-check"],
    },
    sitemap: "https://qosqoit.com/sitemap.xml",
  };
}