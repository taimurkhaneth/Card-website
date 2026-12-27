import { notFound } from "next/navigation";
import { siteBySlug } from "@/lib/sites";
import { siteTitle } from "@/lib/sites/names";
import { getSettings } from "@/lib/repo";
import { OCCASIONS } from "@/lib/occasions";
import { PLAN } from "@/lib/plans";
import { OrderFlow, type PayAccount } from "@/components/site/OrderFlow";

export const dynamic = "force-dynamic";
const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");
export const metadata = { title: "Order a Dawatnama", robots: { index: false } };
const real = (v?: string) => !!v && !/0000|your (name|business)/i.test(v);

/** Ordering a Dawatnama like one of the samples: we make it again with the family's own names, dates and venues. */
export default async function OrderDawatnama({ params, searchParams }: { params: Promise<{ site: string }>; searchParams: Promise<{ plan?: string }> }) {
  const [{ site }, { plan }] = await Promise.all([params, searchParams]);
  const w = siteBySlug(site);
  if (!w) notFound();
  const s = getSettings();
  const accounts: PayAccount[] = [];
  if (real(s.jazzcash)) accounts.push({ key: "jazzcash", label: "JazzCash", lines: [["Number", s.jazzcash], ["Account title", s.jazzcash_title]] });
  if (real(s.easypaisa)) accounts.push({ key: "easypaisa", label: "Easypaisa", lines: [["Number", s.easypaisa], ["Account title", s.easypaisa_title]] });
  if (real(s.bank_account)) accounts.push({ key: "bank", label: "Bank transfer", lines: [["Bank", s.bank_name], ["Account title", s.bank_title], ["Account number", s.bank_account], ...(real(s.bank_iban) ? [["IBAN", s.bank_iban] as [string, string]] : [])] });
  const kind = w.kid?.aqiqah ? "Aqiqah" : w.kid ? "Birthdays" : "Weddings";
  const plans = (["dawatnama", "guests"] as const).map(k => ({ key: k, name: PLAN[k].name, pkr: PLAN[k].pkr, usd: PLAN[k].usd, was: PLAN[k].pkr, days: PLAN[k].days, points: k === "guests" ? PLAN[k].points.slice(1, 4) : PLAN[k].points.slice(0, 3) }));
  return (
    <OrderFlow
      design={{ id: `site:${w.slug}`, slug: `w-${w.slug}`, name: `Dawatnama like ${siteTitle(w)}`, image: `/sites/thumbs/${w.slug}.webp`, kind: "Dawatnama, made again with your names" }}
      backHref={`/w/${w.slug}`} plans={plans} startPlan={plan === "guests" ? "guests" : "dawatnama"}
      occasions={OCCASIONS.map(x => ({ key: x.key, label: x.label }))} occasion={OCCASIONS.find(o => o.label === kind)?.key ?? ""}
      accounts={accounts} intl={s.intl_instructions} whatsapp={s.whatsapp} email={s.support_email}
      mode={s.order_pay_mode === "accounts" ? "accounts" : "whatsapp"} link={`${BASE}/w/${w.slug}`} />
  );
}
