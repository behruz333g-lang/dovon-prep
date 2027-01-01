import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/pricing", "/login", "/signup", "/live", "/privacy", "/terms"],
        disallow: [
          "/api/",
          "/admin",
          "/teacher",
          "/dashboard",
          "/practice",
          "/mock-tests",
          "/mistake-bank",
          "/saved-words",
          "/lessons",
          "/articles",
          "/books",
          "/classes",
          "/onboarding",
          "/profile",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
