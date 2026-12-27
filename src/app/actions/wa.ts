"use server";
import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { requireAdmin, requireStaff, requireUser } from "@/lib/auth";
import { can } from "@/lib/roles";
import { db, now, uid } from "@/lib/db";
import { getSettings, guestsFor, invitationById, saveSettings } from "@/lib/repo";
import { linkFor } from "@/lib/links";
import { logAudit } from "@/lib/team";
import { cancelQueued, enqueue, normalPhone, optOut, retryFailed, sessionFor, waLogout, waStart, waStatus, type WaState } from "@/lib/wa";

const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");

/* ---------- A customer's own WhatsApp ---------- */
export async function myWaStatus(): Promise<WaState> {
  const u = await requireUser();
  return waStatus(sessionFor(u.id));
}
export async function myWaConnect(): Promise<WaState> {
  const u = await requireUser();
  return waStart(sessionFor(u.id));
}
export async function myWaDisconnect() {
  const u = await requireUser();
  cancelQueued({ session: sessionFor(u.id) });
  await waLogout(sessionFor(u.id));
}

/** Puts a WhatsApp message in the queue for every guest of this card who has a phone number. */
export async function sendInvites(invId: string, o: { from: "mine" | "company"; wording: string; who: "new" | "all" | "noreply" }): Promise<{ ok?: string; error?: string }> {
  const u = await requireUser();
  const inv = invitationById(invId);
  if (!inv || (inv.userId !== u.id && !can(u.role, "invitations"))) notFound();
  if (inv.plan !== "guests") return { error: "Sending to each guest comes with the guest list plan." };
  if (inv.status !== "live") return { error: "Your card needs to be live before guests can open it." };
  const s = getSettings();
  if (o.from === "company" && s.wa_company_for_customers !== "on") return { error: "Sending from our number is switched off right now. Connect your own WhatsApp instead." };
  if (!o.wording.includes("{link}")) return { error: "Keep {link} in the message, so each guest gets their own card." };
  const session = o.from === "company" ? "company" : sessionFor(u.id);
  const short = linkFor("card", inv.slug);
  const sentBefore = new Set((db().prepare("SELECT ref FROM wa_messages WHERE kind = 'guest' AND status = 'sent' AND owner_id = ?").all(inv.id) as { ref: string }[]).map(r => r.ref));
  let queued = 0, noPhone = 0, skipped = 0;
  for (const g of guestsFor(inv.id)) {
    if (o.who === "new" && sentBefore.has(g.id)) { skipped++; continue; }
    if (o.who === "noreply" && g.rsvp) { skipped++; continue; }
    if (!normalPhone(g.phone)) { noPhone++; continue; }
    const link = short ? `${BASE}/${short}/${g.token}` : `${BASE}/i/${inv.slug}/${g.token}`;
    const body = o.wording.replaceAll("{name}", g.name).replaceAll("{title}", inv.title).replaceAll("{link}", link);
    if (enqueue({ session, kind: "guest", ref: g.id, ownerId: inv.id, phone: g.phone, name: g.name, body }) === "queued") queued++; else skipped++;
  }
  revalidatePath(`/dashboard/invitations/${invId}`);
  if (!queued) return { error: noPhone ? `None of the guests left to send have a phone number. Add numbers in the list (${noPhone} without one).` : "Everyone on the list has already been sent their card." };
  const mins = Math.ceil((queued * (Number(s.wa_gap_seconds) || 20)) / 60);
  return { ok: `${queued} messages are on their way, one every ~${Number(s.wa_gap_seconds) || 20} seconds (about ${mins} min).${noPhone ? ` ${noPhone} guests have no phone number.` : ""}` };
}
export async function sendProgress(invId: string): Promise<{ queued: number; sending: number; sent: number; failed: number; note: string | null }> {
  const u = await requireUser();
  const inv = invitationById(invId);
  if (!inv || (inv.userId !== u.id && !can(u.role, "invitations"))) notFound();
  const rows = db().prepare("SELECT status, COUNT(*) c FROM wa_messages WHERE owner_id = ? GROUP BY status").all(inv.id) as { status: string; c: number }[];
  const o = { queued: 0, sending: 0, sent: 0, failed: 0 };
  for (const r of rows) if (r.status in o) o[r.status as keyof typeof o] = r.c;
  const waiting = db().prepare("SELECT error FROM wa_messages WHERE owner_id = ? AND status = 'queued' AND error IS NOT NULL LIMIT 1").get(inv.id) as { error: string } | undefined;
  return { ...o, note: waiting?.error ?? null };
}
export async function stopSending(invId: string) {
  const u = await requireUser();
  const inv = invitationById(invId);
  if (!inv || (inv.userId !== u.id && !can(u.role, "invitations"))) notFound();
  const n = cancelQueued({ ownerId: inv.id });
  revalidatePath(`/dashboard/invitations/${invId}`);
  return n;
}

/* ---------- The company number (admin) ---------- */
export async function companyStatus(): Promise<WaState> { await requireStaff("marketing"); return waStatus("company"); }
export async function companyConnect(): Promise<WaState> {
  const me = await requireAdmin();
  logAudit(me, "WhatsApp", "Started connecting the company number");
  return waStart("company");
}
export async function companyDisconnect() {
  const me = await requireAdmin();
  await waLogout("company");
  logAudit(me, "WhatsApp", "Disconnected the company number");
  revalidatePath("/admin/whatsapp");
}
export type Msg = { ok?: string; error?: string } | undefined;
export async function saveWaSettings(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireAdmin();
  const cap = Math.min(1000, Math.max(10, Number(fd.get("wa_daily_cap")) || 200));
  const gap = Math.min(300, Math.max(8, Number(fd.get("wa_gap_seconds")) || 20));
  saveSettings({ wa_daily_cap: String(cap), wa_gap_seconds: String(gap), wa_company_for_customers: fd.get("wa_company_for_customers") === "on" ? "on" : "off" });
  logAudit(me, "WhatsApp", `Daily limit ${cap}, gap ${gap}s, customers can use company number: ${fd.get("wa_company_for_customers") === "on" ? "yes" : "no"}`);
  revalidatePath("/admin/whatsapp");
  return { ok: "Saved." };
}
export async function adminRetry(fd: FormData) {
  await requireStaff("marketing");
  retryFailed({ session: String(fd.get("session") || "") || undefined });
  revalidatePath("/admin/whatsapp");
}
export async function adminCancel(fd: FormData) {
  const me = await requireStaff("marketing");
  const n = cancelQueued({ session: String(fd.get("session") || "") || undefined, kind: String(fd.get("kind") || "") || undefined });
  logAudit(me, "WhatsApp", `Cancelled ${n} waiting messages`);
  revalidatePath("/admin/whatsapp"); revalidatePath("/admin/marketing");
}
export async function addOptOut(_: Msg, fd: FormData): Promise<Msg> {
  await requireStaff("marketing");
  const p = normalPhone(String(fd.get("phone") || ""));
  if (!p) return { error: "That doesn't look like a phone number." };
  optOut(p);
  revalidatePath("/admin/marketing");
  return { ok: `${p} won't get marketing messages.` };
}

/* ---------- Marketing campaigns to customers ---------- */
type Person = { name: string; phone: string };
function audience(kind: string, custom: string): Person[] {
  const q = (sql: string) => (db().prepare(sql).all() as { name: string; phone: string | null }[]).filter(r => r.phone).map(r => ({ name: r.name, phone: String(r.phone) }));
  switch (kind) {
    case "all": return q("SELECT name, phone FROM users WHERE role = 'customer'");
    case "paid": return q("SELECT DISTINCT u.name, u.phone FROM users u JOIN orders o ON o.user_id = u.id AND o.status = 'approved' WHERE u.role = 'customer'");
    case "unpaid": return q("SELECT DISTINCT u.name, u.phone FROM users u JOIN invitations i ON i.user_id = u.id WHERE u.role = 'customer' AND u.id NOT IN (SELECT user_id FROM orders WHERE status = 'approved')");
    case "new30": return q("SELECT name, phone FROM users WHERE role = 'customer' AND created_at >= datetime('now', '-30 days')");
    case "custom": return custom.split(/\r?\n/).map(l => l.split(/[,\t;]/).map(x => x.trim())).filter(p => p.length).map(p => {
      const phone = p.find(x => normalPhone(x)) ?? ""; const name = p.find(x => x && !normalPhone(x)) ?? "";
      return { name, phone };
    }).filter(x => x.phone);
    default: return [];
  }
}
export async function previewAudience(kind: string, custom: string) {
  await requireStaff("marketing");
  const list = audience(kind, custom);
  const uniq = new Map(list.map(p => [normalPhone(p.phone), p]));
  const opted = [...uniq.keys()].filter(p => db().prepare("SELECT 1 FROM wa_optout WHERE phone = ?").get(p)).length;
  return { total: uniq.size - opted, opted };
}
export async function createCampaign(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireStaff("marketing");
  const name = String(fd.get("name") || "").trim() || `Campaign ${new Date().toLocaleDateString("en-GB")}`;
  const kind = String(fd.get("audience") || "all");
  const text = String(fd.get("body") || "").trim();
  if (text.length < 10) return { error: "Write the message first." };
  const s = await waStatus("company");
  const list = audience(kind, String(fd.get("custom") || ""));
  const body = (p: Person) => `${text.replaceAll("{name}", p.name.split(" ")[0] || "there")}\n\nReply STOP to stop these messages.`;
  const id = uid();
  let n = 0;
  const seen = new Set<string>();
  for (const p of list) {
    const ph = normalPhone(p.phone);
    if (!ph || seen.has(ph)) continue;
    seen.add(ph);
    if (enqueue({ session: "company", kind: "campaign", ref: `${id}:${ph}`, ownerId: id, phone: ph, name: p.name, body: body(p) }) === "queued") n++;
  }
  db().prepare("INSERT INTO wa_campaigns (id, name, audience, body, total, created_by, created_at) VALUES (?,?,?,?,?,?,?)").run(id, name, kind, text, n, me.name, now());
  logAudit(me, "Marketing", `Campaign "${name}" to ${n} people (${kind})`);
  revalidatePath("/admin/marketing");
  if (!n) return { error: "Nobody to send to: no phone numbers in that group, or they all asked not to be messaged." };
  return { ok: `${n} messages queued.${s.state !== "ready" ? " They'll start once the company WhatsApp is connected." : ""}` };
}
