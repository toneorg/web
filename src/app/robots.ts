import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Basic SEO for the home page: everything public may be crawled except the API. The simulation says noindex itself.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: SITE_URL ? `${SITE_URL}/sitemap.xml` : undefined,
  };
}
