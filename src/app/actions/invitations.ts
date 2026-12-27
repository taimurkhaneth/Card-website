"use server";
import { autoSale, discountFor, findCoupon, redeemCoupon } from "@/lib/team";
import { cleanName, setLink } from "@/lib/links";
import { can } from "@/lib/roles";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { currentUser, requireUser } from "@/lib/auth";
import {
  addGuests, createOrder, deleteGuest, deleteInvitation, getSettings, invitationById, replaceEvents, setInvitationStatus,
  templateById, templateBySlug, updateGuest, updateInvitationContent, updateInvitationTemplate, eventsFor, setWishHidden,
} from "@/lib/repo";
import { mergeContent } from "@/lib/defaults";
import type { Content, EventItem, Plan } from "@/lib/types";
import { saveUpload } from "@/lib/uploads";

async function own(id: string) {
  const u = await requireUser();
  const inv = invitationById(id);
  if (!inv || (inv.userId !== u.id && !can(u.role, "invitations"))) notFound();
  return { u, inv };
}

export async function startWithTemplate(fd: FormData) {
  const slug = String(fd.get("slug") || "");
  const o = String(fd.get("o") || "");
  if (!templateBySlug(slug)?.active) notFound();
  const target = `/start/${slug}${/^[a-z]+$/.test(o) ? `?o=${o}` : ""}`;
  const u = await currentUser();
  if (!u) redirect(`/signup?next=${encodeURIComponent(target)}`);
  redirect(target);
}

export async function saveInvitation(id: string, payload: { content: Content; events: EventItem[] }) {
  const { inv } = await own(id);
  const content = mergeContent(inv.content.kind, payload.content);
  content.contacts = (content.contacts || []).slice(0, 8).map(c => ({ name: String(c.name || "").slice(0, 80), relation: String(c.relation || "").slice(0, 80), phone: String(c.phone || "").slice(0, 30) }));
  const title = content.kind === "birthday" ? `${content.personName || "Birthday"}${content.personName ? "'s birthday" : ""}`
    : content.kind === "event" ? content.eventTitle || "Celebration" : `${content.groomName || "Groom"} & ${content.brideName || "Bride"}`;
  updateInvitationContent(id, title, content);
  const events = (payload.events || []).slice(0, 20).map(e => ({
    id: String(e.id || ""), name: String(e.name || "Function").slice(0, 60), date: /^\d{4}-\d{2}-\d{2}$/.test(e.date) ? e.date : "",
    startTime: /^\d{2}:\d{2}$/.test(e.startTime) ? e.startTime : "", endTime: /^\d{2}:\d{2}$/.test(e.endTime) ? e.endTime : "",
    venue: String(e.venue || "").slice(0, 120), address: String(e.address || "").slice(0, 240), mapUrl: /^https?:\/\//.test(e.mapUrl || "") ? e.mapUrl.slice(0, 500) : "",
    dressCode: String(e.dressCode || "").slice(0, 120), note: String(e.note || "").slice(0, 300),
  }));
  replaceEvents(id, events);
  revalidatePath(`/i/${inv.slug}`);
  return { ok: true, events: eventsFor(id), savedAt: new Date().toISOString() };
}

export async function changeTemplate(id: string, templateId: string) {
  const { inv } = await own(id);
  const t = templateById(templateId);
  if (!t || !t.active) return { ok: false };
  const cur = templateById(inv.templateId);
  // A paid card can switch to a design of the same price or lower without paying again.
  if (inv.plan !== "none" && cur && t.pricePkr > cur.pricePkr) return { ok: false, error: "This design costs more than the one you paid for. Message us and we will switch it for the difference." };
  updateInvitationTemplate(id, templateId);
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: true };
}

export async function setStatus(id: string, status: "live" | "paused") {
  const { inv } = await own(id);
  if (inv.plan === "none") return;
  setInvitationStatus(id, status);
  revalidatePath(`/dashboard/invitations/${id}`);
}

export async function removeInvitation(fd: FormData) {
  const id = String(fd.get("id"));
  await own(id);
  deleteInvitation(id);
  redirect("/dashboard");
}

/* guests */
export async function importGuests(id: string, text: string, eventIds: string[]) {
  const { inv } = await own(id);
  if (inv.plan !== "guests") return { ok: false, error: "Guest links come with the Invitation + Guest list plan." };
  const rows = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean).slice(0, 1000).map(line => {
    const parts = line.split(/[,\t;]/).map(p => p.trim());
    const name = parts[0];
    let seats = 1, phone = "";
    for (const p of parts.slice(1)) {
      if (/^\d{1,2}$/.test(p)) seats = Number(p);
      else if (/[\d+]{7,}/.test(p.replace(/[\s-]/g, ""))) phone = p;
    }
    return { name, seats, phone, eventIds };
  }).filter(r => r.name);
  addGuests(id, rows);
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: true, added: rows.length };
}
export async function editGuest(id: string, guestId: string, g: { name: string; phone: string; seats: number; eventIds: string[] }) {
  await own(id);
  updateGuest(id, guestId, g);
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: true };
}
export async function removeGuest(id: string, guestId: string) {
  await own(id);
  deleteGuest(id, guestId);
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: true };
}

/* wishes */
export async function setWishVisibility(id: string, wishId: string, hidden: boolean) {
  await own(id);
  setWishHidden(id, wishId, hidden);
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: true };
}

/* checkout */
export type CheckoutState = { error?: string; ref?: string } | undefined;
export async function submitPayment(_: CheckoutState, fd: FormData): Promise<CheckoutState> {
  const id = String(fd.get("id"));
  const { u, inv } = await own(id);
  const t = templateById(inv.templateId);
  if (!t) return { error: "Design not found." };
  const s = getSettings();
  const plan = (String(fd.get("plan")) === "guests" ? "guests" : "basic") as Plan;
  const setup = fd.get("setup") === "on";
  const currency = String(fd.get("currency")) === "USD" ? "USD" : "PKR";
  const method = String(fd.get("method") || "");
  const payerName = String(fd.get("payer") || "").trim().slice(0, 100);
  const txnId = String(fd.get("txn") || "").trim().slice(0, 80);
  if (!["bank", "jazzcash", "easypaisa", "intl"].includes(method)) return { error: "Choose how you paid." };
  if (method !== "intl" && !txnId && !(fd.get("receipt") instanceof File && (fd.get("receipt") as File).size > 0)) {
    return { error: "Add the transaction ID or upload a screenshot of the receipt so we can find your payment." };
  }

  const P = currency === "USD"
    ? { design: t.priceUsd, guests: +s.guest_plan_usd, setup: +s.setup_usd }
    : { design: t.pricePkr, guests: +s.guest_plan_pkr, setup: +s.setup_pkr };
  let amount = 0;
  if (inv.plan === "none") amount = P.design + (plan === "guests" ? P.guests : 0);
  else if (inv.plan === "basic" && plan === "guests") amount = P.guests;
  else if (!setup) return { error: "This card is already on that plan." };
  if (setup) amount += P.setup;

  // Discount: a code the customer typed, or else an automatic sale. Only on the design itself.
  let coupon: string | null = null, discount = 0;
  if (inv.plan === "none") {
    const typed = String(fd.get("coupon") || "").trim();
    if (typed) {
      const r = findCoupon(typed, t);
      if ("error" in r) return { error: r.error };
      discount = discountFor(r.coupon, P.design); coupon = r.coupon.code;
    } else {
      const sale = autoSale(t, P.design);
      if (sale) { discount = sale.off; coupon = sale.coupon.code; }
    }
    if (currency === "USD" && discount && coupon) { // rupee amounts don't apply to dollars: convert a fixed discount by the price ratio
      const c = typed ? findCoupon(typed, t) : null; const cc = c && "coupon" in c ? c.coupon : autoSale(t, P.design)?.coupon;
      if (cc?.kind === "amount") discount = Math.round((cc.value / Math.max(1, t.pricePkr)) * P.design);
    }
    amount = Math.max(0, amount - discount);
  }

  let receipt = "";
  const f = fd.get("receipt");
  if (f instanceof File && f.size > 0) {
    const saved = await saveUpload(f, ["image/png", "image/jpeg", "image/webp", "application/pdf"], 8);
    if ("error" in saved) return { error: saved.error };
    receipt = saved.url;
  }
  const ref = createOrder({ userId: u.id, invitationId: id, plan: inv.plan === "guests" ? "guests" : plan, setup, currency, amount, method, payerName, txnId, receipt, coupon, discount });
  if (coupon) redeemCoupon(coupon);
  revalidatePath(`/dashboard/invitations/${id}`);
  revalidatePath("/admin");
  return { ref };
}

/** Checks a discount code from the checkout form and says how much it takes off the design. */
export async function previewCoupon(code: string, templateId: string, currency: "PKR" | "USD"): Promise<{ off?: number; label?: string; error?: string }> {
  const t = templateById(templateId);
  if (!t) return { error: "Design not found." };
  const r = findCoupon(code, t);
  if ("error" in r) return { error: r.error };
  const price = currency === "USD" ? t.priceUsd : t.pricePkr;
  const off = r.coupon.kind === "amount" && currency === "USD" ? Math.round((r.coupon.value / Math.max(1, t.pricePkr)) * price) : discountFor(r.coupon, price);
  return { off, label: r.coupon.kind === "percent" ? `${r.coupon.value}% off` : "Discount" };
}

/** The customer picks their own short link: noorerasm.com/<name>. */
export async function saveCardLink(id: string, name: string): Promise<{ ok?: string; error?: string }> {
  const { inv } = await own(id);
  const err = setLink("card", inv.slug, cleanName(name));
  if (err) return { error: err };
  revalidatePath(`/dashboard/invitations/${id}`);
  return { ok: cleanName(name) };
}
