import { notFound } from "next/navigation";
import { templateBySlug, getSettings } from "@/lib/repo";
import { OCCASIONS } from "@/lib/occasions";
import { PLAN } from "@/lib/plans";
import { priceFor } from "@/app/actions/order";
import { OrderFlow, type PayAccount } from "@/components/site/OrderFlow";

export const dynamic = "force-dynamic";
const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `Order ${t.name}` : "Order", robots: { index: false } };
}

const real = (v?: string) => !!v && !/0000|your (name|business)/i.test(v);

export default async function OrderPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ o?: string; plan?: string }> }) {
  const [{ slug }, { o, plan }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const s = getSettings();
  const accounts: PayAccount[] = [];
  if (real(s.jazzcash)) accounts.push({ key: "jazzcash", label: "JazzCash", lines: [["Number", s.jazzcash], ["Account title", s.jazzcash_title]] });
  if (real(s.easypaisa)) accounts.push({ key: "easypaisa", label: "Easypaisa", lines: [["Number", s.easypaisa], ["Account title", s.easypaisa_title]] });
  if (real(s.bank_account)) accounts.push({ key: "bank", label: "Bank transfer", lines: [["Bank", s.bank_name], ["Account title", s.bank_title], ["Account number", s.bank_account], ...(real(s.bank_iban) ? [["IBAN", s.bank_iban] as [string, string]] : [])] });
  const plans = [
    { key: "card" as const, name: t.format === "animated" ? "This animated card" : "This card", pkr: await priceFor(t.id, "card", "PKR"), usd: await priceFor(t.id, "card", "USD"), was: t.pricePkr, days: t.format === "animated" ? "2 days" : "1 day",
      points: t.format === "animated" ? ["Your names, dates and venue on this design", "Music, moving pieces, directions and RSVP", "One link to share on WhatsApp"] : ["Your names, date and venue on this design", "Plays music when opened", "One link to share on WhatsApp"] },
    { key: "dawatnama" as const, name: PLAN.dawatnama.name, pkr: PLAN.dawatnama.pkr, usd: PLAN.dawatnama.usd, was: PLAN.dawatnama.pkr, days: PLAN.dawatnama.days, points: PLAN.dawatnama.points.slice(0, 3) },
    { key: "guests" as const, name: PLAN.guests.name, pkr: PLAN.guests.pkr, usd: PLAN.guests.usd, was: PLAN.guests.pkr, days: PLAN.guests.days, points: PLAN.guests.points.slice(1, 4) },
  ];
  return (
    <OrderFlow
      design={{ id: t.id, slug: t.slug, name: t.name, image: t.art?.image ?? null, kind: t.format === "animated" ? "Animated card" : "Still card" }}
      plans={plans} startPlan={plan === "dawatnama" || plan === "guests" ? plan : "card"}
      occasions={OCCASIONS.map(x => ({ key: x.key, label: x.label }))} occasion={o || t.occasion || ""}
      accounts={accounts} intl={s.intl_instructions} whatsapp={s.whatsapp} email={s.support_email}
      mode={s.order_pay_mode === "accounts" ? "accounts" : "whatsapp"} link={`${BASE}/designs/${t.slug}`} />
  );
}
