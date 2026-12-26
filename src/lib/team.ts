import "server-only";
import { db, now, uid } from "./db";
import type { TemplateRow } from "./types";

/* ---------- Activity log: who on the team changed what ---------- */
export function logAudit(u: { id: string; name: string } | null, action: string, detail = "") {
  db().prepare("INSERT INTO audit (ts, user_id, user_name, action, detail) VALUES (?,?,?,?,?)").run(now(), u?.id ?? null, u?.name ?? "System", action, detail.slice(0, 400));
}
export function listAudit(limit = 200) {
  return db().prepare("SELECT * FROM audit ORDER BY id DESC LIMIT ?").all(limit) as { id: number; ts: string; user_name: string; action: string; detail: string }[];
}

/* ---------- Team ---------- */
export function listTeam() {
  return db().prepare("SELECT id, name, email, role, created_at FROM users WHERE role != 'customer' ORDER BY created_at").all() as { id: string; name: string; email: string; role: string; created_at: string }[];
}
export function userByEmail(email: string) {
  return db().prepare("SELECT id, name, email, role FROM users WHERE email = ?").get(email.toLowerCase()) as { id: string; name: string; email: string; role: string } | undefined;
}
export function setRole(id: string, role: string) {
  db().prepare("UPDATE users SET role = ? WHERE id = ?").run(role, id);
}
export function ownerCount() {
  return (db().prepare("SELECT COUNT(*) c FROM users WHERE role = 'admin'").get() as { c: number }).c;
}

/* ---------- Discount codes and sales ---------- */
export type Coupon = { id: string; code: string; label: string | null; kind: "percent" | "amount"; value: number; applies: string; starts: string | null; ends: string | null; max_uses: number | null; used: number; active: number; auto: number; created_at: string };
export function listCoupons() {
  return db().prepare("SELECT * FROM coupons ORDER BY created_at DESC").all() as unknown as Coupon[];
}
export function saveCoupon(c: Omit<Coupon, "id" | "used" | "created_at"> & { id?: string }) {
  if (c.id) {
    db().prepare("UPDATE coupons SET code=?, label=?, kind=?, value=?, applies=?, starts=?, ends=?, max_uses=?, active=?, auto=? WHERE id=?")
      .run(c.code, c.label, c.kind, c.value, c.applies, c.starts, c.ends, c.max_uses, c.active, c.auto, c.id);
    return c.id;
  }
  const id = uid();
  db().prepare("INSERT INTO coupons (id, code, label, kind, value, applies, starts, ends, max_uses, active, auto, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)")
    .run(id, c.code, c.label, c.kind, c.value, c.applies, c.starts, c.ends, c.max_uses, c.active, c.auto, now());
  return id;
}
export function deleteCoupon(id: string) { db().prepare("DELETE FROM coupons WHERE id = ?").run(id); }
export function redeemCoupon(code: string) { db().prepare("UPDATE coupons SET used = used + 1 WHERE code = ?").run(code); }

const today = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
const live = (c: Coupon) => c.active && (!c.starts || c.starts <= today()) && (!c.ends || c.ends >= today()) && (c.max_uses == null || c.used < c.max_uses);
/** "all", "static", "animated", or a design slug. */
const fits = (c: Coupon, t: Pick<TemplateRow, "slug" | "format">) => c.applies === "all" || c.applies === t.format || c.applies === t.slug;

/** Finds a code the customer typed, if it's valid for this design. */
export function findCoupon(code: string, t: Pick<TemplateRow, "slug" | "format">) {
  const c = db().prepare("SELECT * FROM coupons WHERE code = ? COLLATE NOCASE").get(code.trim()) as Coupon | undefined;
  if (!c) return { error: "That code doesn't exist." };
  if (!live(c)) return { error: "That code has expired or been used up." };
  if (!fits(c, t)) return { error: "That code doesn't apply to this design." };
  return { coupon: c };
}
/** A sale that applies by itself (no code needed), the best one for this design. */
export function autoSale(t: Pick<TemplateRow, "slug" | "format">, price: number) {
  const list = (db().prepare("SELECT * FROM coupons WHERE auto = 1").all() as unknown as Coupon[]).filter(c => live(c) && fits(c, t));
  let best: Coupon | null = null, off = 0;
  for (const c of list) { const o = discountFor(c, price); if (o > off) { off = o; best = c; } }
  return best ? { coupon: best, off } : null;
}
export function discountFor(c: Coupon, price: number) {
  return Math.min(price, Math.round(c.kind === "percent" ? (price * c.value) / 100 : c.value));
}

/* ---------- Bulk prices ---------- */
export function setPrice(id: string, pkr: number, usd: number, comparePkr: number | null, compareUsd: number | null) {
  db().prepare("UPDATE templates SET price_pkr = ?, price_usd = ?, compare_pkr = ?, compare_usd = ?, updated_at = ? WHERE id = ?").run(pkr, usd, comparePkr, compareUsd, now(), id);
}
export function setPriceByFormat(format: string, pkr: number, usd: number) {
  return Number(db().prepare("UPDATE templates SET price_pkr = ?, price_usd = ?, updated_at = ? WHERE format = ?").run(pkr, usd, now(), format).changes);
}
