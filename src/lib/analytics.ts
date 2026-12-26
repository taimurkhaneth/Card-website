import "server-only";
import { createHash } from "node:crypto";
import { db } from "./db";
import { getSetting } from "./repo";

/* Our own visitor analytics. No IP address is stored: each visitor gets an ID made from a daily hash,
   so the same person counts once per day and cannot be traced back. */

const BOTS = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|headless|lighthouse|pingdom|monitor|curl|wget|python|axios|node-fetch/i;
export const isBot = (ua: string) => !ua || BOTS.test(ua);

const day = (t = Date.now()) => new Date(t + 5 * 3600e3).toISOString().slice(0, 10); // Pakistan time days

export function visitorId(ip: string, ua: string) {
  const salt = getSetting("auth_secret") || "nr";
  return createHash("sha256").update(`${salt}|${day()}|${ip}|${ua}`).digest("hex").slice(0, 16);
}

export function parseUa(ua: string) {
  const device = /ipad|tablet/i.test(ua) ? "Tablet" : /mobi|android|iphone/i.test(ua) ? "Mobile" : "Desktop";
  const browser = /edg\//i.test(ua) ? "Edge" : /opr\/|opera/i.test(ua) ? "Opera" : /samsungbrowser/i.test(ua) ? "Samsung" : /fbav|fban|instagram/i.test(ua) ? "In-app" : /chrome|crios/i.test(ua) ? "Chrome" : /firefox|fxios/i.test(ua) ? "Firefox" : /safari/i.test(ua) ? "Safari" : "Other";
  const os = /android/i.test(ua) ? "Android" : /iphone|ipad|ios/i.test(ua) ? "iOS" : /windows/i.test(ua) ? "Windows" : /mac os/i.test(ua) ? "macOS" : /linux/i.test(ua) ? "Linux" : "Other";
  return { device, browser, os };
}

/** Time zone to country, for the places our visitors come from. Falls back to the browser language's region. */
const TZ: Record<string, string> = {
  "Asia/Karachi": "PK", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW", "Asia/Bahrain": "BH", "Asia/Muscat": "OM",
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dhaka": "BD", "Asia/Kabul": "AF", "Asia/Tehran": "IR", "Europe/Istanbul": "TR", "Asia/Kuala_Lumpur": "MY", "Asia/Singapore": "SG",
  "Europe/London": "GB", "Europe/Dublin": "IE", "Europe/Paris": "FR", "Europe/Berlin": "DE", "Europe/Madrid": "ES", "Europe/Rome": "IT", "Europe/Amsterdam": "NL",
  "Europe/Brussels": "BE", "Europe/Oslo": "NO", "Europe/Stockholm": "SE", "Europe/Copenhagen": "DK", "Europe/Vienna": "AT", "Europe/Zurich": "CH", "Europe/Athens": "GR", "Europe/Lisbon": "PT", "Europe/Warsaw": "PL",
  "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US", "America/Los_Angeles": "US", "America/Phoenix": "US", "America/Detroit": "US", "America/Anchorage": "US", "Pacific/Honolulu": "US",
  "America/Toronto": "CA", "America/Vancouver": "CA", "America/Edmonton": "CA", "Australia/Sydney": "AU", "Australia/Melbourne": "AU", "Australia/Perth": "AU", "Australia/Brisbane": "AU", "Pacific/Auckland": "NZ",
};
export function country(headers: Headers, tz?: string, lang?: string) {
  const h = headers.get("cf-ipcountry") || headers.get("x-vercel-ip-country") || headers.get("x-country");
  if (h && h !== "XX") return h.toUpperCase();
  if (tz && TZ[tz]) return TZ[tz];
  const m = /-([A-Za-z]{2})$/.exec(lang || "");
  return m ? m[1].toUpperCase() : "Unknown";
}

const refHost = (r?: string) => {
  if (!r) return null;
  try { const h = new URL(r).hostname.replace(/^www\./, ""); return /noorerasm\.com$|localhost/.test(h) ? null : h; } catch { return null; }
};

export function recordView(v: { path: string; ref?: string; utm?: string; country: string; ua: string; vid: string; sid?: string }) {
  const { device, browser, os } = parseUa(v.ua);
  const r = db().prepare("INSERT INTO visits (ts, day, path, ref, utm, country, device, browser, os, vid, sid) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
    .run(Date.now(), day(), v.path.slice(0, 200), refHost(v.ref), v.utm?.slice(0, 80) || null, v.country, device, browser, os, v.vid, v.sid?.slice(0, 24) || null);
  return Number(r.lastInsertRowid);
}
export function recordLeave(id: number, vid: string, ms: number) {
  db().prepare("UPDATE visits SET dur = ? WHERE id = ? AND vid = ?").run(Math.min(Math.max(0, Math.round(ms / 1000)), 1800), id, vid);
}
export function recordClick(c: { path: string; label: string; href?: string; vid: string }) {
  db().prepare("INSERT INTO clicks (ts, day, path, label, href, vid) VALUES (?,?,?,?,?,?)")
    .run(Date.now(), day(), c.path.slice(0, 200), c.label.slice(0, 80), c.href?.slice(0, 200) || null, c.vid);
}

/* ---------- Reports ---------- */
type Row = Record<string, string | number>;
const all = (sql: string, ...p: (string | number)[]) => db().prepare(sql).all(...p) as Row[];

export function report(days: number) {
  const to = day(), from = day(Date.now() - (days - 1) * 864e5);
  const pFrom = day(Date.now() - (2 * days - 1) * 864e5), pTo = day(Date.now() - days * 864e5);
  const tot = (a: string, b: string) => all(`SELECT COUNT(*) v, COUNT(DISTINCT vid) u, COALESCE(AVG(NULLIF(dur,0)),0) d,
      (SELECT COUNT(*) FROM (SELECT sid FROM visits WHERE day BETWEEN ?1 AND ?2 AND sid IS NOT NULL GROUP BY sid HAVING COUNT(*) = 1)) one,
      COUNT(DISTINCT sid) s FROM visits WHERE day BETWEEN ?1 AND ?2`, a, b)[0];
  const now = tot(from, to), prev = tot(pFrom, pTo);
  const daily = all("SELECT day d, COUNT(*) v, COUNT(DISTINCT vid) u FROM visits WHERE day BETWEEN ? AND ? GROUP BY day", from, to);
  const byDay = new Map(daily.map(r => [r.d as string, r]));
  const series = Array.from({ length: days }, (_, i) => { const d = day(Date.now() - (days - 1 - i) * 864e5); const r = byDay.get(d); return { d, v: Number(r?.v ?? 0), u: Number(r?.u ?? 0) }; });
  const pagesNow = all("SELECT path, COUNT(*) v, COUNT(DISTINCT vid) u, COALESCE(AVG(NULLIF(dur,0)),0) d FROM visits WHERE day BETWEEN ? AND ? GROUP BY path ORDER BY v DESC LIMIT 40", from, to);
  const pagesPrev = new Map(all("SELECT path, COUNT(*) v FROM visits WHERE day BETWEEN ? AND ? GROUP BY path", pFrom, pTo).map(r => [r.path as string, Number(r.v)]));
  const pages = pagesNow.map(r => ({ path: String(r.path), v: Number(r.v), u: Number(r.u), d: Math.round(Number(r.d)), prev: pagesPrev.get(String(r.path)) ?? 0 }));
  const movers = [...pages].map(p => ({ ...p, delta: p.v - p.prev })).filter(p => p.delta !== 0);
  const up = movers.filter(m => m.delta > 0).sort((a, b) => b.delta - a.delta).slice(0, 6);
  const down = [...movers.filter(m => m.delta < 0),
    ...[...pagesPrev].filter(([p]) => !pages.some(x => x.path === p)).map(([path, prev]) => ({ path, v: 0, u: 0, d: 0, prev, delta: -prev }))]
    .sort((a, b) => a.delta - b.delta).slice(0, 6);
  const group = (col: string) => all(`SELECT COALESCE(${col}, 'Direct') k, COUNT(DISTINCT vid) u, COUNT(*) v FROM visits WHERE day BETWEEN ? AND ? GROUP BY k ORDER BY u DESC LIMIT 12`, from, to);
  return {
    from, to, now, prev, series, pages, up, down,
    refs: group("ref"), countries: group("country"), devices: group("device"), browsers: group("browser"), oses: group("os"),
    campaigns: all("SELECT utm k, COUNT(DISTINCT vid) u, COUNT(*) v FROM visits WHERE day BETWEEN ? AND ? AND utm IS NOT NULL GROUP BY utm ORDER BY u DESC LIMIT 10", from, to),
    clicks: all("SELECT label, path, COUNT(*) c, COUNT(DISTINCT vid) u FROM clicks WHERE day BETWEEN ? AND ? GROUP BY label, path ORDER BY c DESC LIMIT 15", from, to),
    entries: all(`SELECT path k, COUNT(*) v FROM visits v1 WHERE day BETWEEN ? AND ? AND sid IS NOT NULL AND id = (SELECT MIN(id) FROM visits v2 WHERE v2.sid = v1.sid) GROUP BY path ORDER BY v DESC LIMIT 8`, from, to),
    hours: all("SELECT CAST(((ts / 3600000) + 5) % 24 AS INTEGER) h, COUNT(*) v FROM visits WHERE day BETWEEN ? AND ? GROUP BY h", from, to),
    live: Number(all("SELECT COUNT(DISTINCT vid) c FROM visits WHERE ts > ?", Date.now() - 5 * 60e3)[0].c),
    livePages: all("SELECT path, COUNT(DISTINCT vid) c FROM visits WHERE ts > ? GROUP BY path ORDER BY c DESC LIMIT 6", Date.now() - 5 * 60e3),
  };
}
export type Report = ReturnType<typeof report>;

/** Delete visit records older than 13 months, so the table stays small. */
export function pruneVisits() {
  const cut = day(Date.now() - 400 * 864e5);
  db().prepare("DELETE FROM visits WHERE day < ?").run(cut);
  db().prepare("DELETE FROM clicks WHERE day < ?").run(cut);
}
