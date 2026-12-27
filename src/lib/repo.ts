import "server-only";
import { db, now, token, uid } from "./db";
import type { Content, EventItem, Fonts, Kind, Palette, Plan, TemplateRow, ArtSpec, Format } from "./types";
import { DEFAULT_SETTINGS } from "./settings-defaults";
import { mergeContent } from "./defaults";
import { occasionContent, occasionEvents, occasionForTemplate, type OccasionKey } from "./occasions";
import { applyArtSample } from "./art-sample";
import { ensureLink } from "./links";
import { dec, enc } from "./crypto";

type R = Record<string, unknown>;
const J = <T,>(s: unknown, fb: T): T => { try { return JSON.parse(String(s)) as T; } catch { return fb; } };

/* ---------------- settings ---------------- */
export function getSettings(): Record<string, string> {
  const rows = db().prepare("SELECT key, value FROM settings").all() as { key: string; value: string }[];
  const out: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  return out;
}
export function getSetting(key: string) {
  const r = db().prepare("SELECT value FROM settings WHERE key = ?").get(key) as { value: string } | undefined;
  return r?.value ?? DEFAULT_SETTINGS[key] ?? "";
}
export function saveSettings(values: Record<string, string>) {
  const st = db().prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value");
  for (const [k, v] of Object.entries(values)) if (k !== "auth_secret") st.run(k, v);
}

/* ---------------- users ---------------- */
export type User = { id: string; email: string; name: string; phone: string | null; role: "customer" | "admin"; created_at: string; password_hash: string };
export function userByEmail(email: string) {
  return db().prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase().trim()) as User | undefined;
}
export function userById(id: string) {
  const u = db().prepare("SELECT * FROM users WHERE id = ?").get(id) as User | undefined;
  return u ? { ...u, phone: u.phone ? dec(u.phone) : u.phone } : undefined;
}
export function createUser(u: { email: string; name: string; phone?: string; passwordHash: string }) {
  const id = uid();
  db().prepare("INSERT INTO users (id, email, name, phone, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, 'customer', ?)")
    .run(id, u.email.toLowerCase().trim(), u.name.trim(), u.phone ? enc(u.phone) : null, u.passwordHash, now());
  return id;
}
export function listUsers() {
  return (db().prepare(`SELECT u.id, u.email, u.name, u.phone, u.role, u.created_at,
      (SELECT COUNT(*) FROM invitations i WHERE i.user_id = u.id) AS invitations,
      (SELECT COALESCE(SUM(amount),0) FROM orders o WHERE o.user_id = u.id AND o.status='approved' AND o.currency='PKR') AS spent_pkr
    FROM users u ORDER BY u.created_at DESC`).all() as R[]).map(r => ({ ...r, phone: r.phone ? dec(r.phone) : null }) as R);
}
export function setUserRole(id: string, role: "customer" | "admin") {
  db().prepare("UPDATE users SET role = ? WHERE id = ?").run(role, id);
}
export function setUserPassword(id: string, hash: string) {
  db().prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hash, id);
}

/* ---------------- templates ---------------- */
function mapTemplate(r: R): TemplateRow {
  return {
    id: String(r.id), slug: String(r.slug), name: String(r.name), tagline: String(r.tagline), description: String(r.description),
    category: String(r.category), kind: r.kind as Kind, layout: r.layout as TemplateRow["layout"],
    palette: J<Palette>(r.palette, {} as Palette), fonts: J<Fonts>(r.fonts, {} as Fonts),
    pricePkr: Number(r.price_pkr), comparePkr: r.compare_pkr == null ? null : Number(r.compare_pkr),
    priceUsd: Number(r.price_usd), compareUsd: r.compare_usd == null ? null : Number(r.compare_usd),
    featured: !!r.featured, active: !!r.active, sort: Number(r.sort),
    art: r.art ? J<ArtSpec | null>(r.art, null) : null, music: String(r.music ?? ""), occasion: String(r.occasion ?? ""), format: (["static", "animated", "video"].includes(String(r.format)) ? r.format : "static") as Format,
  };
}
export function listTemplates(opts: { activeOnly?: boolean } = {}) {
  const rows = db().prepare(`SELECT * FROM templates ${opts.activeOnly ? "WHERE active = 1" : ""} ORDER BY sort, created_at`).all() as R[];
  return rows.map(mapTemplate);
}
export function templateBySlug(slug: string) {
  const r = db().prepare("SELECT * FROM templates WHERE slug = ?").get(slug) as R | undefined;
  return r ? mapTemplate(r) : undefined;
}
export function templateById(id: string) {
  const r = db().prepare("SELECT * FROM templates WHERE id = ?").get(id) as R | undefined;
  return r ? mapTemplate(r) : undefined;
}
export function saveTemplate(t: Omit<TemplateRow, "id" | "art" | "music" | "occasion"> & { id?: string }) {
  const params = [t.slug, t.name, t.tagline, t.description, t.category, t.kind, t.layout, JSON.stringify(t.palette), JSON.stringify(t.fonts),
    t.pricePkr, t.comparePkr, t.priceUsd, t.compareUsd, t.featured ? 1 : 0, t.active ? 1 : 0, t.sort, t.format] as const;
  if (t.id) {
    db().prepare(`UPDATE templates SET slug=?, name=?, tagline=?, description=?, category=?, kind=?, layout=?, palette=?, fonts=?,
      price_pkr=?, compare_pkr=?, price_usd=?, compare_usd=?, featured=?, active=?, sort=?, format=?, updated_at=? WHERE id=?`).run(...params, now(), t.id);
    return t.id;
  }
  const id = uid();
  db().prepare(`INSERT INTO templates (slug, name, tagline, description, category, kind, layout, palette, fonts,
      price_pkr, compare_pkr, price_usd, compare_usd, featured, active, sort, format, id, created_at, updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(...params, id, now(), now());
  return id;
}
export function deleteTemplate(id: string) {
  const used = db().prepare("SELECT COUNT(*) AS c FROM invitations WHERE template_id = ?").get(id) as { c: number };
  if (used.c > 0) return false;
  db().prepare("DELETE FROM templates WHERE id = ?").run(id);
  return true;
}
export function templateUsage() {
  return Object.fromEntries((db().prepare("SELECT template_id, COUNT(*) AS c FROM invitations GROUP BY template_id").all() as { template_id: string; c: number }[]).map(r => [r.template_id, r.c]));
}

/* ---------------- invitations ---------------- */
export type InvitationRow = {
  id: string; slug: string; userId: string; templateId: string; title: string; content: Content;
  plan: Plan; status: "draft" | "live" | "paused"; views: number; createdAt: string; updatedAt: string;
};
function mapInv(r: R): InvitationRow {
  const content = J<Partial<Content>>(r.content, {});
  return {
    id: String(r.id), slug: String(r.slug), userId: String(r.user_id), templateId: String(r.template_id), title: String(r.title),
    content: mergeContent((content.kind as Kind) || "wedding", content),
    plan: r.plan as Plan, status: r.status as InvitationRow["status"], views: Number(r.views),
    createdAt: String(r.created_at), updatedAt: String(r.updated_at),
  };
}
export function createInvitation(userId: string, template: TemplateRow, occasion?: OccasionKey) {
  const id = uid();
  const occ = occasion ?? occasionForTemplate(template);
  const seeded = applyArtSample(occasionContent(occ), occasionEvents(occ), template.art);
  const content = seeded.content;
  const title = content.kind === "birthday" ? `${content.personName}'s birthday` : content.kind === "event" ? content.eventTitle : `${content.groomName} & ${content.brideName}`;
  let slug = token(8);
  while (db().prepare("SELECT 1 FROM invitations WHERE slug = ?").get(slug)) slug = token(8);
  db().prepare("INSERT INTO invitations (id, slug, user_id, template_id, title, content, plan, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'none', 'draft', ?, ?)")
    .run(id, slug, userId, template.id, title, JSON.stringify(content), now(), now());
  const ins = db().prepare("INSERT INTO events (id, invitation_id, sort, name, date, start_time, end_time, venue, address, map_url, dress_code, note) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
  seeded.events.forEach((e, i) => ins.run(uid(), id, i, e.name, e.date, e.startTime, e.endTime, e.venue, e.address, e.mapUrl, e.dressCode, e.note));
  return id;
}
export function invitationById(id: string) {
  const r = db().prepare("SELECT * FROM invitations WHERE id = ?").get(id) as R | undefined;
  return r ? mapInv(r) : undefined;
}
export function invitationBySlug(slug: string) {
  const r = db().prepare("SELECT * FROM invitations WHERE slug = ?").get(slug) as R | undefined;
  return r ? mapInv(r) : undefined;
}
export function invitationsForUser(userId: string) {
  return (db().prepare("SELECT * FROM invitations WHERE user_id = ? ORDER BY updated_at DESC").all(userId) as R[]).map(mapInv);
}
export function listInvitations() {
  return db().prepare(`SELECT i.id, i.slug, i.title, i.plan, i.status, i.views, i.created_at, i.updated_at, u.name AS owner, u.email AS owner_email, t.name AS template, t.slug AS template_slug,
      (SELECT COUNT(*) FROM guests g WHERE g.invitation_id = i.id) AS guests,
      (SELECT COUNT(*) FROM rsvps r WHERE r.invitation_id = i.id) AS rsvps
    FROM invitations i JOIN users u ON u.id = i.user_id JOIN templates t ON t.id = i.template_id ORDER BY i.updated_at DESC`).all() as R[];
}
export function updateInvitationContent(id: string, title: string, content: Content) {
  db().prepare("UPDATE invitations SET title = ?, content = ?, updated_at = ? WHERE id = ?").run(title, JSON.stringify(content), now(), id);
}
export function updateInvitationTemplate(id: string, templateId: string) {
  db().prepare("UPDATE invitations SET template_id = ?, updated_at = ? WHERE id = ?").run(templateId, now(), id);
}
export function setInvitationStatus(id: string, status: InvitationRow["status"]) {
  db().prepare("UPDATE invitations SET status = ?, updated_at = ? WHERE id = ?").run(status, now(), id);
}
export function setInvitationPlan(id: string, plan: Plan) {
  db().prepare("UPDATE invitations SET plan = ?, status = CASE WHEN ? = 'none' THEN 'draft' ELSE 'live' END, updated_at = ? WHERE id = ?").run(plan, plan, now(), id);
}
export function deleteInvitation(id: string) {
  db().prepare("DELETE FROM invitations WHERE id = ?").run(id);
}
export function bumpViews(id: string) {
  db().prepare("UPDATE invitations SET views = views + 1 WHERE id = ?").run(id);
}

/* ---------------- events ---------------- */
function mapEvent(r: R): EventItem {
  return { id: String(r.id), name: String(r.name), date: String(r.date), startTime: String(r.start_time), endTime: String(r.end_time),
    venue: String(r.venue), address: String(r.address), mapUrl: String(r.map_url), dressCode: String(r.dress_code), note: String(r.note) };
}
export function eventsFor(invitationId: string) {
  return (db().prepare("SELECT * FROM events WHERE invitation_id = ? ORDER BY sort, date, start_time").all(invitationId) as R[]).map(mapEvent);
}
export function replaceEvents(invitationId: string, events: EventItem[]) {
  const d = db();
  const existing = new Set((d.prepare("SELECT id FROM events WHERE invitation_id = ?").all(invitationId) as { id: string }[]).map(r => r.id));
  const keep = new Set<string>();
  const upd = d.prepare("UPDATE events SET sort=?, name=?, date=?, start_time=?, end_time=?, venue=?, address=?, map_url=?, dress_code=?, note=? WHERE id=? AND invitation_id=?");
  const ins = d.prepare("INSERT INTO events (sort, name, date, start_time, end_time, venue, address, map_url, dress_code, note, id, invitation_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)");
  events.forEach((e, i) => {
    const vals = [i, e.name, e.date, e.startTime, e.endTime, e.venue, e.address, e.mapUrl, e.dressCode, e.note] as const;
    if (e.id && existing.has(e.id)) { upd.run(...vals, e.id, invitationId); keep.add(e.id); }
    else { ins.run(...vals, uid(), invitationId); }
  });
  for (const id of existing) if (!keep.has(id)) d.prepare("DELETE FROM events WHERE id = ?").run(id);
}

/* ---------------- guests ---------------- */
export type GuestRow = { id: string; token: string; name: string; phone: string; seats: number; eventIds: string[]; opens: number; lastOpenedAt: string | null;
  rsvp?: { attending: string; count: number; message: string; createdAt: string } };
export function guestsFor(invitationId: string): GuestRow[] {
  const rows = db().prepare("SELECT * FROM guests WHERE invitation_id = ? ORDER BY created_at").all(invitationId) as R[];
  const rsvps = db().prepare("SELECT guest_id, attending, count, message, created_at FROM rsvps WHERE invitation_id = ? AND guest_id IS NOT NULL ORDER BY created_at").all(invitationId) as R[];
  const latest = new Map<string, R>();
  for (const r of rsvps) latest.set(String(r.guest_id), r);
  return rows.map(r => {
    const rs = latest.get(String(r.id));
    return { id: String(r.id), token: String(r.token), name: dec(r.name), phone: dec(r.phone), seats: Number(r.seats),
      eventIds: J<string[]>(r.event_ids, []), opens: Number(r.opens), lastOpenedAt: (r.last_opened_at as string) ?? null,
      rsvp: rs ? { attending: String(rs.attending), count: Number(rs.count), message: dec(rs.message), createdAt: String(rs.created_at) } : undefined };
  });
}
export function guestByToken(invitationId: string, tok: string) {
  const r = db().prepare("SELECT * FROM guests WHERE invitation_id = ? AND token = ?").get(invitationId, tok) as R | undefined;
  return r ? { id: String(r.id), token: String(r.token), name: dec(r.name), seats: Number(r.seats), eventIds: J<string[]>(r.event_ids, []) } : undefined;
}
export function addGuests(invitationId: string, list: { name: string; phone?: string; seats?: number; eventIds?: string[] }[]) {
  const ins = db().prepare("INSERT INTO guests (id, invitation_id, token, name, phone, seats, event_ids, created_at) VALUES (?,?,?,?,?,?,?,?)");
  for (const g of list) {
    let tk = token(6);
    while (db().prepare("SELECT 1 FROM guests WHERE token = ?").get(tk)) tk = token(6);
    ins.run(uid(), invitationId, tk, enc(g.name.trim()), enc(g.phone?.trim() ?? ""), Math.max(1, g.seats ?? 1), JSON.stringify(g.eventIds ?? []), now());
  }
}
export function updateGuest(invitationId: string, id: string, g: { name: string; phone: string; seats: number; eventIds: string[] }) {
  db().prepare("UPDATE guests SET name=?, phone=?, seats=?, event_ids=? WHERE id=? AND invitation_id=?")
    .run(enc(g.name.trim()), enc(g.phone.trim()), Math.max(1, g.seats), JSON.stringify(g.eventIds), id, invitationId);
}
export function deleteGuest(invitationId: string, id: string) {
  db().prepare("DELETE FROM guests WHERE id = ? AND invitation_id = ?").run(id, invitationId);
}
export function markGuestOpened(id: string) {
  db().prepare("UPDATE guests SET opens = opens + 1, last_opened_at = ? WHERE id = ?").run(now(), id);
}

/* ---------------- rsvps ---------------- */
export function addRsvp(r: { invitationId: string; guestId?: string; name: string; attending: string; count: number; eventIds: string[]; message: string }) {
  db().prepare("INSERT INTO rsvps (id, invitation_id, guest_id, name, attending, count, event_ids, message, created_at) VALUES (?,?,?,?,?,?,?,?,?)")
    .run(uid(), r.invitationId, r.guestId ?? null, enc(r.name.slice(0, 120)), r.attending, Math.max(0, Math.min(50, r.count)), JSON.stringify(r.eventIds), enc(r.message.slice(0, 600)), now());
}
export function rsvpsFor(invitationId: string) {
  return (db().prepare("SELECT * FROM rsvps WHERE invitation_id = ? ORDER BY created_at DESC").all(invitationId) as R[]).map(r => ({
    id: String(r.id), guestId: (r.guest_id as string) ?? null, name: dec(r.name), attending: String(r.attending), count: Number(r.count),
    eventIds: J<string[]>(r.event_ids, []), message: dec(r.message), createdAt: String(r.created_at),
  }));
}

/* ---------------- wishes ---------------- */
export type WishRow = { id: string; name: string; message: string; hidden: boolean; createdAt: string };
export function addWish(w: { invitationId: string; guestId?: string; name: string; message: string }) {
  const id = uid();
  db().prepare("INSERT INTO wishes (id, invitation_id, guest_id, name, message, hidden, created_at) VALUES (?,?,?,?,?,0,?)")
    .run(id, w.invitationId, w.guestId ?? null, enc(w.name.slice(0, 80)), enc(w.message.slice(0, 500)), now());
  return id;
}
export function wishesFor(invitationId: string, includeHidden = false): WishRow[] {
  const rows = db().prepare(`SELECT * FROM wishes WHERE invitation_id = ? ${includeHidden ? "" : "AND hidden = 0"} ORDER BY created_at DESC LIMIT 300`).all(invitationId) as R[];
  return rows.map(r => ({ id: String(r.id), name: dec(r.name), message: dec(r.message), hidden: !!r.hidden, createdAt: String(r.created_at) }));
}
export function setWishHidden(invitationId: string, id: string, hidden: boolean) {
  db().prepare("UPDATE wishes SET hidden = ? WHERE id = ? AND invitation_id = ?").run(hidden ? 1 : 0, id, invitationId);
}

/* ---------------- orders ---------------- */
export type OrderRow = { id: string; ref: string; user_id: string; invitation_id: string; plan: Plan; setup: number; currency: string; amount: number;
  method: string; payer_name: string; txn_id: string; receipt: string; status: "pending" | "approved" | "rejected"; admin_note: string; created_at: string; reviewed_at: string | null };
export function createOrder(o: { userId: string; invitationId: string; plan: Plan; setup: boolean; currency: string; amount: number; method: string; payerName: string; txnId: string; receipt: string; coupon?: string | null; discount?: number }) {
  const id = uid();
  const ref = "NR-" + token(6).toUpperCase();
  db().prepare("INSERT INTO orders (id, ref, user_id, invitation_id, plan, setup, currency, amount, method, payer_name, txn_id, receipt, status, created_at, coupon, discount) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,'pending',?,?,?)")
    .run(id, ref, o.userId, o.invitationId, o.plan, o.setup ? 1 : 0, o.currency, o.amount, o.method, enc(o.payerName), enc(o.txnId), o.receipt, now(), o.coupon ?? null, o.discount ?? 0);
  return ref;
}
export function ordersForInvitation(invitationId: string) {
  return (db().prepare("SELECT * FROM orders WHERE invitation_id = ? ORDER BY created_at DESC").all(invitationId) as unknown as OrderRow[]).map(o => ({ ...o, payer_name: dec(o.payer_name), txn_id: dec(o.txn_id) }));
}
export function listOrders(status?: string) {
  const where = status ? "WHERE o.status = ?" : "";
  const st = db().prepare(`SELECT o.*, u.name AS user_name, u.email AS user_email, u.phone AS user_phone, i.title AS invitation_title, i.slug AS invitation_slug
    FROM orders o JOIN users u ON u.id = o.user_id JOIN invitations i ON i.id = o.invitation_id ${where} ORDER BY o.created_at DESC`);
  return ((status ? st.all(status) : st.all()) as (OrderRow & { user_name: string; user_email: string; user_phone: string | null; invitation_title: string; invitation_slug: string })[])
    .map(o => ({ ...o, user_phone: o.user_phone ? dec(o.user_phone) : null, payer_name: dec(o.payer_name), txn_id: dec(o.txn_id) }));
}
export function orderById(id: string) {
  const o = db().prepare("SELECT * FROM orders WHERE id = ?").get(id) as OrderRow | undefined;
  return o ? { ...o, payer_name: dec(o.payer_name), txn_id: dec(o.txn_id) } : undefined;
}
export function reviewOrder(id: string, status: "approved" | "rejected", note: string) {
  const o = orderById(id);
  if (!o) return;
  db().prepare("UPDATE orders SET status = ?, admin_note = ?, reviewed_at = ? WHERE id = ?").run(status, note, now(), id);
  if (status === "approved") {
    const inv = invitationById(o.invitation_id);
    if (inv) ensureLink("card", inv.slug, inv.title);
    const rank = { none: 0, basic: 1, guests: 2 } as const;
    if (inv && rank[o.plan] >= rank[inv.plan]) setInvitationPlan(o.invitation_id, o.plan);
  }
}

/* ---------------- stats ---------------- */
export function stats() {
  const d = db();
  const one = (sql: string) => (d.prepare(sql).get() as { c: number }).c;
  return {
    users: one("SELECT COUNT(*) AS c FROM users WHERE role='customer'"),
    invitations: one("SELECT COUNT(*) AS c FROM invitations"),
    live: one("SELECT COUNT(*) AS c FROM invitations WHERE plan != 'none'"),
    pending: one("SELECT COUNT(*) AS c FROM orders WHERE status='pending'"),
    revenuePkr: one("SELECT COALESCE(SUM(amount),0) AS c FROM orders WHERE status='approved' AND currency='PKR'"),
    revenueUsd: one("SELECT COALESCE(SUM(amount),0) AS c FROM orders WHERE status='approved' AND currency='USD'"),
    revenue30Pkr: one("SELECT COALESCE(SUM(amount),0) AS c FROM orders WHERE status='approved' AND currency='PKR' AND created_at >= datetime('now','-30 days')"),
    guests: one("SELECT COUNT(*) AS c FROM guests"),
    rsvps: one("SELECT COUNT(*) AS c FROM rsvps"),
    views: one("SELECT COALESCE(SUM(views),0) AS c FROM invitations"),
  };
}
export function signupsByDay(days = 30) {
  return d30(`SELECT substr(created_at,1,10) AS d, COUNT(*) AS c FROM users WHERE role='customer' AND created_at >= date('now', '-${days} days') GROUP BY d`, days);
}
export function revenueByDay(days = 30) {
  return d30(`SELECT substr(created_at,1,10) AS d, SUM(amount) AS c FROM orders WHERE status='approved' AND currency='PKR' AND created_at >= date('now', '-${days} days') GROUP BY d`, days);
}
function d30(sql: string, days: number) {
  const rows = new Map((db().prepare(sql).all() as { d: string; c: number }[]).map(r => [r.d, r.c]));
  const out: { d: string; c: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(); dt.setDate(dt.getDate() - i);
    const k = dt.toISOString().slice(0, 10);
    out.push({ d: k, c: rows.get(k) ?? 0 });
  }
  return out;
}
export function topTemplates() {
  return db().prepare(`SELECT t.name, t.slug, COUNT(i.id) AS c, SUM(CASE WHEN i.plan != 'none' THEN 1 ELSE 0 END) AS paid
    FROM templates t LEFT JOIN invitations i ON i.template_id = t.id GROUP BY t.id ORDER BY paid DESC, c DESC LIMIT 6`).all() as { name: string; slug: string; c: number; paid: number }[];
}
