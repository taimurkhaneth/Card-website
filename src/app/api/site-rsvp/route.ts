import { NextResponse } from "next/server";
import { saveReplies, siteBySlug } from "@/lib/sites";
import type { SiteReply } from "@/lib/sites/types";

const hits = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const h = hits.get(ip), t = Date.now();
  if (h && t - h.t < 60_000 && h.n >= 10) return NextResponse.json({ error: "Too many replies from this device. Try again in a minute." }, { status: 429 });
  hits.set(ip, h && t - h.t < 60_000 ? { n: h.n + 1, t: h.t } : { n: 1, t });
  const b = await req.json().catch(() => null) as { site?: string; family?: string; replies?: SiteReply[] } | null;
  const site = b?.site ? siteBySlug(b.site) : undefined;
  if (!site || !b?.family || !Array.isArray(b.replies)) return NextResponse.json({ error: "Something is missing from this reply." }, { status: 400 });
  const r = saveReplies(site, b.family, b.replies.slice(0, 10));
  return NextResponse.json(r, { status: r.error ? 400 : 200 });
}
