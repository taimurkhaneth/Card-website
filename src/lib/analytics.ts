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

/* ---------- Customer journey: sessions, sources and the buying steps ---------- */

/** The buying steps, in order. A session's "stage" is the furthest step it reached. */
export const STEPS = [
  { key: "land", label: "Arrived on the site" },
  { key: "view_design", label: "Opened a design" },
  { key: "start_order", label: "Pressed Order" },
  { key: "details", label: "Filled in their details" },
  { key: "whatsapp_receipt", label: "Went to WhatsApp with their order" },
  { key: "paid", label: "Payment confirmed" },
] as const;
const RANK: Record<string, number> = Object.fromEntries(STEPS.map((s, i) => [s.key, i]));
/** Other things worth counting that aren't a step in the line. */
export const SIDE_EVENTS: Record<string, string> = {
  try_free: "Tried a design free", whatsapp_chat: "Opened a WhatsApp chat", plan_selected: "Chose a plan", copy_account: "Copied a payment account",
  view_plans: "Looked at prices", play_preview: "Played a preview", order_back: "Went back from the order page",
};

/** Where a visit came from, in plain words. */
export function classifySource(s: { utm_source?: string; utm_medium?: string; fbclid?: boolean; gclid?: boolean; ref?: string }) {
  const u = (s.utm_source || "").toLowerCase(), m = (s.utm_medium || "").toLowerCase();
  const r = (() => { try { return s.ref ? new URL(s.ref).hostname.replace(/^www\./, "") : ""; } catch { return ""; } })();
  const paid = /paid|cpc|ads?|sponsored/.test(m);
  if (s.fbclid || /^(fb|facebook|ig|instagram|meta)$/.test(u)) {
    const ig = /ig|instagram/.test(u) || /instagram/.test(r);
    return (s.fbclid || paid || u === "meta") ? (ig ? "Instagram ads" : "Meta ads") : (ig ? "Instagram" : "Facebook");
  }
  if (s.gclid || (u === "google" && paid)) return "Google ads";
  if (u) return u.charAt(0).toUpperCase() + u.slice(1);
  if (/instagram/.test(r)) return "Instagram";
  if (/facebook|fb\.|messenger/.test(r)) return "Facebook";
  if (/google\./.test(r)) return "Google search";
  if (/bing|yahoo|duckduckgo/.test(r)) return "Other search";
  if (/whatsapp|wa\.me/.test(r)) return "WhatsApp";
  if (/tiktok/.test(r)) return "TikTok";
  if (/youtube/.test(r)) return "YouTube";
  if (r && !/noorerasm|localhost/.test(r)) return r;
  return "Direct";
}

export function touchSession(v: { sid: string; vid: string; path: string; source?: string; campaign?: string; country: string; ua: string }) {
  const t = Date.now();
  const have = db().prepare("SELECT sid FROM sessions WHERE sid = ?").get(v.sid);
  if (!have) {
    db().prepare("INSERT INTO sessions (sid, vid, day, first_ts, last_ts, source, campaign, landing, device, country, pages, last_path) VALUES (?,?,?,?,?,?,?,?,?,?,1,?)")
      .run(v.sid, v.vid, day(t), t, t, v.source || "Direct", v.campaign || null, v.path, parseUa(v.ua).device, v.country, v.path);
    recordEvent({ sid: v.sid, vid: v.vid, name: "land", path: v.path, label: v.source || "Direct" });
  } else {
    db().prepare("UPDATE sessions SET last_ts = ?, pages = pages + 1, last_path = ? WHERE sid = ?").run(t, v.path, v.sid);
  }
  const m = /^\/designs\/([^/?#]+)$/.exec(v.path);
  if (m) recordEvent({ sid: v.sid, vid: v.vid, name: "view_design", path: v.path, label: m[1] });
  const o = /^\/order\/(?:dawatnama\/)?([^/?#]+)/.exec(v.path);
  if (o) recordEvent({ sid: v.sid, vid: v.vid, name: "start_order", path: v.path, label: o[1] });
  const w = /^\/w\/([^/?#]+)$/.exec(v.path);
  if (w) recordEvent({ sid: v.sid, vid: v.vid, name: "view_design", path: v.path, label: `Dawatnama: ${w[1]}` });
}

export function recordEvent(e: { sid?: string | null; vid: string; name: string; path?: string; label?: string }) {
  const name = e.name.slice(0, 40);
  if (!(name in RANK) && !(name in SIDE_EVENTS)) return;
  db().prepare("INSERT INTO track_events (ts, day, sid, vid, name, path, label) VALUES (?,?,?,?,?,?,?)").run(Date.now(), day(), e.sid ?? null, e.vid, name, e.path?.slice(0, 200) ?? null, e.label?.slice(0, 120) ?? null);
  if (e.sid && name in RANK) db().prepare("UPDATE sessions SET stage = MAX(stage, ?) WHERE sid = ?").run(RANK[name], e.sid);
}

export function funnel(days: number, source?: string) {
  const from = day(Date.now() - (days - 1) * 864e5);
  const where = source ? "AND s.source = ?" : "";
  const args = (source ? [from, source] : [from]) as string[];
  const total = Number((db().prepare(`SELECT COUNT(*) c FROM sessions s WHERE s.day >= ? ${where}`).get(...args) as { c: number }).c);
  const steps = STEPS.map((st, i) => ({ ...st, n: Number((db().prepare(`SELECT COUNT(*) c FROM sessions s WHERE s.day >= ? ${where} AND s.stage >= ?`).get(...args, i) as { c: number }).c) }));
  const bySource = db().prepare(`SELECT source, COUNT(*) n, SUM(stage >= 1) designs, SUM(stage >= 2) orders, SUM(stage >= 3) details, SUM(stage >= 4) receipts, SUM(stage >= 5) paid, AVG(pages) pages
    FROM sessions WHERE day >= ? GROUP BY source ORDER BY n DESC LIMIT 15`).all(from) as { source: string; n: number; designs: number; orders: number; details: number; receipts: number; paid: number; pages: number }[];
  const side = db().prepare(`SELECT e.name, COUNT(DISTINCT e.sid) n FROM track_events e JOIN sessions s ON s.sid = e.sid WHERE e.day >= ? ${where} GROUP BY e.name`).all(...args) as { name: string; n: number }[];
  // Where people left: the last page of sessions that never reached "details"
  const exits = db().prepare(`SELECT last_path k, COUNT(*) n, AVG(stage) st FROM sessions s WHERE s.day >= ? ${where} AND s.stage < 3 GROUP BY last_path ORDER BY n DESC LIMIT 12`).all(...args) as { k: string; n: number; st: number }[];
  const exitByStep = STEPS.slice(0, -1).map((st, i) => ({ step: st.label, left: steps[i].n - steps[i + 1].n }));
  const designs = db().prepare(`SELECT label k, COUNT(DISTINCT e.sid) n FROM track_events e JOIN sessions s ON s.sid = e.sid WHERE e.day >= ? ${where} AND e.name = 'view_design' GROUP BY label ORDER BY n DESC LIMIT 10`).all(...args) as { k: string; n: number }[];
  const ordered = new Map((db().prepare(`SELECT label k, COUNT(DISTINCT e.sid) n FROM track_events e JOIN sessions s ON s.sid = e.sid WHERE e.day >= ? ${where} AND e.name = 'start_order' GROUP BY label`).all(...args) as { k: string; n: number }[]).map(r => [r.k, r.n]));
  const sources = (db().prepare("SELECT DISTINCT source FROM sessions WHERE day >= ? ORDER BY source").all(from) as { source: string }[]).map(r => r.source);
  return { total, steps, bySource, side, exits, exitByStep, designs: designs.map(d => ({ ...d, ordered: ordered.get(d.k) ?? 0 })), sources };
}

/** The latest visits, each with every page and step in order: to see exactly what people did before they left. */
export function journeys(limit: number, source?: string, onlyReached?: number) {
  const w: string[] = [], a: (string | number)[] = [];
  if (source) { w.push("source = ?"); a.push(source); }
  if (onlyReached != null) { w.push("stage >= ?"); a.push(onlyReached); }
  a.push(limit);
  const ss = db().prepare(`SELECT * FROM sessions ${w.length ? "WHERE " + w.join(" AND ") : ""} ORDER BY last_ts DESC LIMIT ?`).all(...a) as { sid: string; source: string; campaign: string | null; landing: string; device: string; country: string; pages: number; last_path: string; stage: number; first_ts: number; last_ts: number }[];
  return ss.map(s => {
    const pv = db().prepare("SELECT ts, path, dur FROM visits WHERE sid = ? ORDER BY ts LIMIT 60").all(s.sid) as { ts: number; path: string; dur: number }[];
    const ev = db().prepare("SELECT ts, name, label FROM track_events WHERE sid = ? AND name NOT IN ('land','view_design','start_order') ORDER BY ts LIMIT 60").all(s.sid) as { ts: number; name: string; label: string | null }[];
    const steps = [...pv.map(p => ({ ts: p.ts, kind: "page" as const, text: p.path, dur: p.dur })), ...ev.map(e => ({ ts: e.ts, kind: "event" as const, text: SIDE_EVENTS[e.name] ?? STEPS.find(x => x.key === e.name)?.label ?? e.name, dur: 0, label: e.label }))].sort((x, y) => x.ts - y.ts);
    return { ...s, steps };
  });
}
