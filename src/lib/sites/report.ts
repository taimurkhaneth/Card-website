import "server-only";
import { dec } from "../crypto";
import { createHmac } from "node:crypto";
import { db } from "@/lib/db";
import { getSetting } from "@/lib/repo";
import type { WeddingSite } from "./types";

/** The private key in a host's replies link. It only opens that one site's replies. */
export function hostKey(slug: string) {
  return createHmac("sha256", process.env.AUTH_SECRET || getSetting("auth_secret")).update(`replies:${slug}`).digest("hex").slice(0, 20);
}
export const hostLink = (slug: string) => `/w/${slug}/replies?k=${hostKey(slug)}`;

type Row = { site: string; family: string; event: string; status: string; count: number; message: string; updated_at: string };
export type FamilyLine = { slug: string; name: string; contact: string; seats: number; events: string[];
  replies: Record<string, { status: "yes" | "no"; count: number }>; message: string; updated: string };
export type EventLine = { id: string; name: string; invited: number; seats: number; yes: number; no: number; waiting: number; guests: number };

export function siteReport(site: WeddingSite) {
  const rows = db().prepare("SELECT * FROM site_replies WHERE site = ?").all(site.slug) as unknown as Row[];
  const fams: FamilyLine[] = site.families.map(f => {
    const mine = rows.filter(r => r.family === f.slug && f.events.includes(r.event));
    const replies: FamilyLine["replies"] = {};
    mine.forEach(r => { replies[r.event] = { status: r.status === "yes" ? "yes" : "no", count: Number(r.count) }; });
    return { slug: f.slug, name: f.name, contact: f.contact ?? "", seats: f.seats, events: f.events, replies,
      message: mine.map(r => dec(r.message)).find(Boolean) ?? "", updated: mine.map(r => r.updated_at).sort().pop() ?? "" };
  });
  const events: EventLine[] = site.events.map(e => {
    const inv = fams.filter(f => f.events.includes(e.id));
    const yes = inv.filter(f => f.replies[e.id]?.status === "yes");
    const no = inv.filter(f => f.replies[e.id]?.status === "no");
    return { id: e.id, name: e.name, invited: inv.length, seats: inv.reduce((a, f) => a + f.seats, 0), yes: yes.length, no: no.length,
      waiting: inv.length - yes.length - no.length, guests: yes.reduce((a, f) => a + f.replies[e.id].count, 0) };
  });
  const replied = fams.filter(f => Object.keys(f.replies).length).length;
  return { fams, events, replied };
}

const cell = (v: string | number) => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export function siteCsv(site: WeddingSite) {
  const { fams } = siteReport(site);
  const head = ["Family", "Contact", "Seats", ...site.events.map(e => `${e.name}`), "Guests coming (total)", "Message", "Last reply"];
  const lines = fams.map(f => {
    const per = site.events.map(e => !f.events.includes(e.id) ? "Not invited" : !f.replies[e.id] ? "No reply yet" : f.replies[e.id].status === "yes" ? `Yes, ${f.replies[e.id].count}` : "No");
    const total = Object.values(f.replies).reduce((a, r) => Math.max(a, r.status === "yes" ? r.count : 0), 0);
    return [f.name, f.contact, f.seats, ...per, total, f.message, f.updated ? new Date(f.updated).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : ""].map(cell).join(",");
  });
  return "\uFEFF" + [head.map(cell).join(","), ...lines].join("\r\n");
}
