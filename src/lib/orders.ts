import "server-only";
import { db, now, uid } from "./db";
import { dec, enc } from "./crypto";
import { token } from "./db";

/* Order requests: a visitor picks a design and plan, leaves a name and WhatsApp number, pays by bank or wallet
   and sends the receipt on WhatsApp. No account needed. The team confirms the payment in the admin. */

export type OrderStatus = "new" | "receipt_sent" | "paid" | "done" | "cancelled";
export const STATUS_LABEL: Record<OrderStatus, string> = { new: "Details left, not paid yet", receipt_sent: "Opened WhatsApp with their order", paid: "Payment confirmed", done: "Card delivered", cancelled: "Cancelled" };

export type OrderRequest = { id: string; ref: string; template_id: string; plan: string; amount: number; currency: string; name: string; phone: string; occasion: string | null; event_date: string | null;
  names_on_card: string | null; notes: string | null; status: OrderStatus; admin_note: string | null; sid: string | null; source: string | null; created_at: string; updated_at: string };

export function createRequest(o: { templateId: string; plan: string; amount: number; currency: string; name: string; phone: string; occasion?: string; eventDate?: string; namesOnCard?: string; notes?: string; sid?: string; source?: string }) {
  const id = uid(), ref = "NR-" + token(6).toUpperCase();
  db().prepare(`INSERT INTO order_requests (id, ref, template_id, plan, amount, currency, name, phone, occasion, event_date, names_on_card, notes, sid, source, created_at, updated_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(id, ref, o.templateId, o.plan, o.amount, o.currency, enc(o.name), enc(o.phone), o.occasion ?? null, o.eventDate ?? null,
    o.namesOnCard ? enc(o.namesOnCard) : null, o.notes ? enc(o.notes) : null, o.sid ?? null, o.source ?? null, now(), now());
  return ref;
}
const decode = (r: OrderRequest): OrderRequest => ({ ...r, name: dec(r.name), phone: dec(r.phone), names_on_card: r.names_on_card ? dec(r.names_on_card) : null, notes: r.notes ? dec(r.notes) : null });
export function requestByRef(ref: string) {
  const r = db().prepare("SELECT * FROM order_requests WHERE ref = ?").get(ref) as OrderRequest | undefined;
  return r ? decode(r) : undefined;
}
export function listRequests(status?: string) {
  const rows = (status && status !== "all" ? db().prepare("SELECT * FROM order_requests WHERE status = ? ORDER BY created_at DESC LIMIT 300").all(status) : db().prepare("SELECT * FROM order_requests ORDER BY created_at DESC LIMIT 300").all()) as OrderRequest[];
  return rows.map(decode);
}
export function setRequestStatus(ref: string, status: OrderStatus, note?: string) {
  db().prepare("UPDATE order_requests SET status = ?, admin_note = COALESCE(?, admin_note), updated_at = ? WHERE ref = ?").run(status, note ?? null, now(), ref);
}
export function requestCounts() {
  const rows = db().prepare("SELECT status, COUNT(*) c FROM order_requests GROUP BY status").all() as { status: string; c: number }[];
  const o: Record<string, number> = { new: 0, receipt_sent: 0, paid: 0, done: 0, cancelled: 0 };
  for (const r of rows) o[r.status] = r.c;
  return o;
}
