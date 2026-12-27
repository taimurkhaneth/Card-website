"use server";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { templateById } from "@/lib/repo";
import { siteBySlug } from "@/lib/sites";
import { PLAN } from "@/lib/plans";
import { autoSale } from "@/lib/team";
import { normalPhone } from "@/lib/wa";
import { createRequest, requestByRef, setRequestStatus, type OrderStatus } from "@/lib/orders";
import { recordEvent, visitorId } from "@/lib/analytics";
import { requireStaff } from "@/lib/auth";
import { logAudit } from "@/lib/team";
import { db } from "@/lib/db";

export type OrderPlan = "card" | "dawatnama" | "guests";

/** What each choice costs for this design: the card's own price (with any sale), or the Dawatnama prices. */
export async function priceFor(templateId: string, plan: OrderPlan, currency: "PKR" | "USD") {
  if (templateId.startsWith("site:")) { const p = PLAN[plan === "guests" ? "guests" : "dawatnama"]; return currency === "USD" ? p.usd : p.pkr; }
  const t = templateById(templateId);
  if (!t) return 0;
  if (plan === "card") {
    const base = currency === "USD" ? t.priceUsd : t.pricePkr;
    const sale = autoSale(t, t.pricePkr);
    if (!sale) return base;
    return currency === "USD" ? Math.max(0, Math.round(base * (1 - sale.off / Math.max(1, t.pricePkr)))) : Math.max(0, base - sale.off);
  }
  const p = PLAN[plan];
  return currency === "USD" ? p.usd : p.pkr;
}

async function who() {
  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "0";
  return visitorId(ip, h.get("user-agent") || "");
}

export type OrderState = { error?: string; ref?: string; amount?: number; currency?: string } | undefined;

export async function placeOrder(_: OrderState, fd: FormData): Promise<OrderState> {
  const tid = String(fd.get("template"));
  const site = tid.startsWith("site:") ? siteBySlug(tid.slice(5)) : undefined;
  const t = site ? { id: tid, slug: `dawatnama/${site.slug}` } : templateById(tid);
  if (!t) return { error: "That design isn't available any more. Please pick another." };
  let plan = (["card", "dawatnama", "guests"].includes(String(fd.get("plan"))) ? String(fd.get("plan")) : "card") as OrderPlan;
  if (site && plan === "card") plan = "dawatnama";
  const currency = fd.get("currency") === "USD" ? "USD" : "PKR";
  const name = String(fd.get("name") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  if (name.length < 2) return { error: "Please write your name." };
  if (!normalPhone(phone)) return { error: "Please write your WhatsApp number, like 0300 1234567 or +44 7700 900123." };
  const sid = String(fd.get("sid") || "").slice(0, 24) || undefined;
  const source = sid ? (db().prepare("SELECT source FROM sessions WHERE sid = ?").get(sid) as { source: string } | undefined)?.source : undefined;
  const amount = await priceFor(t.id, plan, currency);
  const ref = createRequest({ templateId: t.id, plan, amount, currency, name: name.slice(0, 80), phone: phone.slice(0, 30),
    occasion: String(fd.get("occasion") || "").slice(0, 40) || undefined, eventDate: String(fd.get("event_date") || "").slice(0, 20) || undefined,
    namesOnCard: String(fd.get("names_on_card") || "").trim().slice(0, 160) || undefined, notes: String(fd.get("notes") || "").trim().slice(0, 600) || undefined, sid, source });
  recordEvent({ sid, vid: await who(), name: "details", path: `/order/${t.slug}`, label: ref });
  revalidatePath("/admin/requests");
  return { ref, amount, currency };
}

/** The customer pressed "Send receipt on WhatsApp". */
export async function receiptSent(ref: string, sid?: string) {
  const r = requestByRef(ref);
  if (!r) return;
  if (r.status === "new") setRequestStatus(ref, "receipt_sent");
  recordEvent({ sid: sid || r.sid, vid: await who(), name: "whatsapp_receipt", path: "/order", label: ref });
}

/* ---------- Admin ---------- */
export async function updateRequest(fd: FormData) {
  const me = await requireStaff("orders");
  const ref = String(fd.get("ref")), status = String(fd.get("status")) as OrderStatus;
  if (!["new", "receipt_sent", "paid", "done", "cancelled"].includes(status)) return;
  const r = requestByRef(ref);
  if (!r) return;
  setRequestStatus(ref, status, String(fd.get("note") || "").trim() || undefined);
  if (status === "paid" && r.status !== "paid") recordEvent({ sid: r.sid, vid: "admin", name: "paid", path: "/admin", label: ref });
  logAudit(me, "Orders", `${ref} marked ${status}`);
  revalidatePath("/admin/requests");
}
