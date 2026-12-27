import { isStaff } from "@/lib/roles";
import { NextResponse } from "next/server";
import { classifySource, country, isBot, recordClick, recordEvent, recordLeave, recordView, touchSession, visitorId } from "@/lib/analytics";
import { currentUser } from "@/lib/auth";

/** Receives page views, clicks and time on page from the tracker in the browser. */
export async function POST(req: Request) {
  const ua = req.headers.get("user-agent") || "";
  if (isBot(ua)) return new NextResponse(null, { status: 204 });
  let b: { t?: string; p?: string; r?: string; u?: string; tz?: string; l?: string; s?: string; id?: number; ms?: number; label?: string; href?: string; n?: string;
    src?: { utm_source?: string; utm_medium?: string; utm_campaign?: string; fbclid?: boolean; gclid?: boolean; ref?: string } };
  try { b = JSON.parse(await req.text()); } catch { return new NextResponse(null, { status: 400 }); }
  const path = String(b.p || "/").replace(/^\/i\/[^/]+/, "/i/guest-link"); // never store private guest tokens
  if (!path.startsWith("/") || /^\/(admin|dashboard|api|_next)/.test(path)) return new NextResponse(null, { status: 204 });
  const u = await currentUser().catch(() => null);
  if (isStaff(u?.role)) return new NextResponse(null, { status: 204 }); // the team's own visits don't count
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || req.headers.get("x-real-ip") || "0";
  const vid = visitorId(ip, ua);
  if (b.t === "pv") {
    const c = country(req.headers, b.tz, b.l);
    const id = recordView({ path, ref: b.r, utm: b.u, country: c, ua, vid, sid: b.s });
    if (b.s) touchSession({ sid: String(b.s).slice(0, 24), vid, path, source: b.src ? classifySource(b.src) : undefined, campaign: b.src?.utm_campaign?.slice(0, 80), country: c, ua });
    return NextResponse.json({ id });
  }
  if (b.t === "ev" && b.n) { recordEvent({ sid: b.s ? String(b.s).slice(0, 24) : null, vid, name: String(b.n), path, label: b.label }); return new NextResponse(null, { status: 204 }); }
  if (b.t === "leave" && b.id) recordLeave(Number(b.id), vid, Number(b.ms) || 0);
  if (b.t === "click" && b.label) recordClick({ path, label: String(b.label), href: b.href, vid });
  return new NextResponse(null, { status: 204 });
}
