import type { MetadataRoute } from "next";
import { listTemplates } from "@/lib/repo";
import { OCCASIONS } from "@/lib/occasions";

export const dynamic = "force-dynamic";
const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");

/** Every public page, for Google and other search engines. Customers' own cards are private and left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({ url: `${BASE}${path}`, lastModified: now, changeFrequency, priority });
  return [
    page("/", 1, "daily"),
    page("/designs", 0.9, "daily"),
    page("/pricing", 0.8),
    page("/live-demo", 0.7),
    page("/videos", 0.6),
    page("/faq", 0.6, "monthly"),
    page("/about", 0.5, "monthly"),
    page("/contact", 0.5, "monthly"),
    ...OCCASIONS.map(o => page(`/invitations/${o.key}`, 0.8)),
    ...listTemplates({ activeOnly: true }).map(t => ({ url: `${BASE}/designs/${t.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    page("/privacy", 0.2, "monthly"),
    page("/terms", 0.2, "monthly"),
  ];
}
