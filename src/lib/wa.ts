import "server-only";
import { db, now, uid } from "./db";
import { getSettings } from "./repo";
import { dec, enc, fingerprint } from "./crypto";

/* Talks to the WhatsApp service and keeps the outgoing message queue.
   Sessions: "company" (Noor-e-Rasm's own number) and "u_<userId>" (a customer's own number). */

const URL_ = process.env.WA_URL || "http://whatsapp:3200";
const KEY = process.env.WA_SECRET || "noorerasm-wa-internal";

export type WaState = { state: "off" | "sleeping" | "starting" | "qr" | "ready" | "failed" | "unavailable"; qr?: string | null; me?: { number?: string; name?: string } | null; error?: string | null };

async function call(path: string, method = "GET", body?: object): Promise<Record<string, unknown>> {
  const r = await fetch(`${URL_}${path}`, { method, headers: { "x-wa-key": KEY, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined, cache: "no-store", signal: AbortSignal.timeout(45000) });
  return r.json();
}
export const sessionFor = (userId: string) => `u_${userId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
export async function waStatus(session: string): Promise<WaState> {
  try { return (await call(`/s/${session}`)) as WaState; } catch { return { state: "unavailable" }; }
}
export async function waStart(session: string): Promise<WaState> {
  try { return (await call(`/s/${session}/start`, "POST")) as WaState; } catch { return { state: "unavailable" }; }
}
export async function waLogout(session: string) {
  try { await call(`/s/${session}/logout`, "POST"); } catch {}
}

/** Pakistani numbers in any common form (0300…, 300…, +92 300…) become 92300…; others keep their country code. */
export function normalPhone(p: string) {
  let d = (p || "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (/^03\d{9}$/.test(d)) d = "92" + d.slice(1);
  else if (/^3\d{9}$/.test(d)) d = "92" + d;
  return d.length >= 10 && d.length <= 15 ? d : "";
}

export function isOptedOut(phone: string) {
  return !!db().prepare("SELECT 1 FROM wa_optout WHERE phone = ?").get(fingerprint(normalPhone(phone) || phone));
}
export function optOut(phone: string) {
  const p = normalPhone(phone);
  if (p) db().prepare("INSERT OR IGNORE INTO wa_optout (phone, created_at) VALUES (?, ?)").run(fingerprint(p), now());
}
/** How many people asked not to be messaged (their numbers are stored only as fingerprints). */
export function optOutCount() {
  return (db().prepare("SELECT COUNT(*) c FROM wa_optout").get() as { c: number }).c;
}

export function enqueue(m: { session: string; kind: "guest" | "campaign" | "test"; ref?: string; ownerId?: string; phone: string; name?: string; body: string }) {
  const phone = normalPhone(m.phone);
  if (!phone) return "bad-number";
  if (m.kind === "campaign" && isOptedOut(phone)) return "opted-out";
  // don't queue the same guest twice while one is still waiting
  if (m.ref && db().prepare("SELECT 1 FROM wa_messages WHERE kind = ? AND ref = ? AND status IN ('queued','sending')").get(m.kind, m.ref)) return "already-queued";
  db().prepare("INSERT INTO wa_messages (id, session, kind, ref, owner_id, to_phone, to_name, body, created_at) VALUES (?,?,?,?,?,?,?,?,?)")
    .run(uid(), m.session, m.kind, m.ref ?? null, m.ownerId ?? null, enc(phone), m.name ? enc(m.name) : null, enc(m.body), now());
  return "queued";
}

export function queueStats(filter: { session?: string; ownerId?: string; kind?: string } = {}) {
  const w: string[] = [], p: string[] = [];
  if (filter.session) { w.push("session = ?"); p.push(filter.session); }
  if (filter.ownerId) { w.push("owner_id = ?"); p.push(filter.ownerId); }
  if (filter.kind) { w.push("kind = ?"); p.push(filter.kind); }
  const rows = db().prepare(`SELECT status, COUNT(*) c FROM wa_messages ${w.length ? "WHERE " + w.join(" AND ") : ""} GROUP BY status`).all(...p) as { status: string; c: number }[];
  const o: Record<string, number> = { queued: 0, sending: 0, sent: 0, failed: 0 };
  for (const r of rows) o[r.status] = r.c;
  return o;
}
export function recentMessages(limit = 100, filter: { session?: string; ownerId?: string } = {}) {
  const w: string[] = [], p: (string | number)[] = [];
  if (filter.session) { w.push("session = ?"); p.push(filter.session); }
  if (filter.ownerId) { w.push("owner_id = ?"); p.push(filter.ownerId); }
  p.push(limit);
  return (db().prepare(`SELECT * FROM wa_messages ${w.length ? "WHERE " + w.join(" AND ") : ""} ORDER BY created_at DESC LIMIT ?`).all(...p) as {
    id: string; session: string; kind: string; ref: string | null; to_phone: string; to_name: string | null; body: string; status: string; error: string | null; created_at: string; sent_at: string | null }[])
    .map(r => ({ ...r, to_phone: dec(r.to_phone), to_name: r.to_name ? dec(r.to_name) : null, body: dec(r.body) }));
}
/** Latest message status for each guest of a card, for the guest list. */
export function guestSendStatus(guestIds: string[]) {
  if (!guestIds.length) return {} as Record<string, { status: string; error: string | null; at: string }>;
  const rows = db().prepare(`SELECT ref, status, error, COALESCE(sent_at, created_at) at FROM wa_messages WHERE kind = 'guest' AND ref IN (${guestIds.map(() => "?").join(",")}) ORDER BY created_at`).all(...guestIds) as { ref: string; status: string; error: string | null; at: string }[];
  const o: Record<string, { status: string; error: string | null; at: string }> = {};
  for (const r of rows) o[r.ref] = r;
  return o;
}
export function retryFailed(filter: { session?: string; ownerId?: string }) {
  const w = ["status = 'failed'"], p: string[] = [];
  if (filter.session) { w.push("session = ?"); p.push(filter.session); }
  if (filter.ownerId) { w.push("owner_id = ?"); p.push(filter.ownerId); }
  return Number(db().prepare(`UPDATE wa_messages SET status = 'queued', error = NULL WHERE ${w.join(" AND ")} AND error NOT LIKE '%isn''t on WhatsApp%'`).run(...p).changes);
}
export function cancelQueued(filter: { session?: string; ownerId?: string; kind?: string }) {
  const w = ["status = 'queued'"], p: string[] = [];
  if (filter.session) { w.push("session = ?"); p.push(filter.session); }
  if (filter.ownerId) { w.push("owner_id = ?"); p.push(filter.ownerId); }
  if (filter.kind) { w.push("kind = ?"); p.push(filter.kind); }
  return Number(db().prepare(`DELETE FROM wa_messages WHERE ${w.join(" AND ")}`).run(...p).changes);
}

/* ---------- The sender: one message at a time per number, with human-like gaps and a daily cap ---------- */
const last = new Map<string, number>();
let busy = false;
const today = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);

export async function tick() {
  if (busy) return;
  busy = true;
  try {
    const s = getSettings();
    const cap = Math.max(1, Number(s.wa_daily_cap) || 200), gap = Math.max(8, Number(s.wa_gap_seconds) || 20) * 1000;
    const sessions = db().prepare("SELECT DISTINCT session FROM wa_messages WHERE status = 'queued'").all() as { session: string }[];
    for (const { session } of sessions) {
      const wait = gap * (0.7 + Math.random() * 0.8);
      if (Date.now() - (last.get(session) ?? 0) < wait) continue;
      const sentToday = (db().prepare("SELECT COUNT(*) c FROM wa_messages WHERE session = ? AND status = 'sent' AND substr(sent_at, 1, 10) = ?").get(session, today()) as { c: number }).c;
      if (sentToday >= cap) continue;
      const m = db().prepare("SELECT * FROM wa_messages WHERE session = ? AND status = 'queued' ORDER BY created_at LIMIT 1").get(session) as { id: string; to_phone: string; body: string; kind: string } | undefined;
      if (!m) continue;
      const to = dec(m.to_phone), text = dec(m.body);
      if (m.kind === "campaign" && isOptedOut(to)) { db().prepare("UPDATE wa_messages SET status = 'failed', error = 'Asked not to get messages' WHERE id = ?").run(m.id); continue; }
      db().prepare("UPDATE wa_messages SET status = 'sending' WHERE id = ?").run(m.id);
      last.set(session, Date.now());
      let r: { ok?: boolean; wait?: boolean; error?: string } = {};
      try { r = await call(`/s/${session}/send`, "POST", { to, text }) as typeof r; } catch { r = { wait: true }; }
      if (r.ok) db().prepare("UPDATE wa_messages SET status = 'sent', error = NULL, sent_at = ? WHERE id = ?").run(now(), m.id);
      else if (r.wait) db().prepare("UPDATE wa_messages SET status = 'queued', error = ? WHERE id = ?").run(r.error || "Waiting for WhatsApp to connect", m.id);
      else db().prepare("UPDATE wa_messages SET status = 'failed', error = ? WHERE id = ?").run(r.error || "Could not send", m.id);
    }
  } finally { busy = false; }
}
