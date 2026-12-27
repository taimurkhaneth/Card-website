import type { MetadataRoute } from "next";

const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/dashboard", "/api/", "/i/", "/login", "/signup", "/start", "/demo/", "/files/"] }],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
