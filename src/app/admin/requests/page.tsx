import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { listRequests, requestCounts, STATUS_LABEL, type OrderStatus } from "@/lib/orders";
import { listTemplates } from "@/lib/repo";
import { waLink, money } from "@/lib/format";
import { PLAN } from "@/lib/plans";
import { siteBySlug } from "@/lib/sites";
import { siteTitle } from "@/lib/sites/names";
import { PageHead } from "@/components/admin/PageHead";
import { DesignThumb } from "@/components/admin/DesignThumb";
import { updateRequest } from "@/app/actions/order";

export const dynamic = "force-dynamic";
const TABS: [string, string][] = [["open", "Need action"], ["new", "Not paid yet"], ["receipt_sent", "Receipt sent"], ["paid", "Paid"], ["done", "Delivered"], ["cancelled", "Cancelled"], ["all", "All"]];
const when = (d: string) => new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

export default async function Requests({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  await requireStaff("orders");
  const tab = (await searchParams).s || "open";
  const c = requestCounts();
  const all = listRequests(tab === "open" || tab === "all" ? undefined : tab).filter(r => tab !== "open" || r.status === "new" || r.status === "receipt_sent");
  const tpl = new Map(listTemplates().map(t => [t.id, t]));
  const planName = (p: string, tid: string) => p === "card" ? (tpl.get(tid)?.format === "animated" ? "Animated card" : "Still card") : PLAN[p as "dawatnama" | "guests"]?.name ?? p;
  return (
    <div className="admin-page">
      <PageHead title="Orders" sub="People who pressed Order, left their details, and pay by WhatsApp receipt. Newest first."
        help={<>Every order from the site lands here, even before payment, so you can follow up. <b>Not paid yet</b>: they left their name and number but haven&apos;t said they paid; send a friendly WhatsApp reminder. <b>Receipt sent</b>: they pressed &ldquo;Send receipt on WhatsApp&rdquo;; check your WhatsApp and bank, then mark it <b>Paid</b>. Once you&apos;ve made their card, mark it <b>Delivered</b>. The order number (NR-…) is in their WhatsApp message.</>} />
      <div className="flex flex-wrap gap-2 mb-4">
        {TABS.map(([k, l]) => {
          const n = k === "open" ? c.new + c.receipt_sent : k === "all" ? Object.values(c).reduce((a, b) => a + b, 0) : c[k];
          return <Link key={k} href={`/admin/requests?s=${k}`} className={`px-4 py-2 rounded-full text-sm ${tab === k ? "bg-kohl text-white" : "bg-white ring-1 ring-[#E4DCCB]"}`}>{l} <span className="opacity-70">{n}</span></Link>;
        })}
      </div>
      {all.length === 0 ? <p className="panel p-6 text-ink-soft">Nothing here. New orders appear the moment someone fills in their details.</p> : (
        <ul className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 420px), 1fr))" }}>
          {all.map(r => {
            const site = r.template_id.startsWith("site:") ? siteBySlug(r.template_id.slice(5)) : undefined;
            const t = site ? { slug: `w-${site.slug}`, name: `Dawatnama like ${siteTitle(site)}`, art: { image: `/sites/thumbs/${site.slug}.webp` } } : tpl.get(r.template_id);
            const reply = waLink(r.phone, r.status === "new"
              ? `Assalam o alaikum ${r.name.split(" ")[0]}! This is Noor-e-Rasm about your order ${r.ref} for the ${t?.name ?? ""} design (${money(r.amount, r.currency)}). Can we help you with the payment?`
              : `Assalam o alaikum ${r.name.split(" ")[0]}! Thank you for your order ${r.ref}. `);
            return (
              <li key={r.id} className="panel p-4 flex flex-col gap-3">
                <div className="flex gap-3">
                  {t && <DesignThumb slug={t.slug} image={t.art?.image} className="w-14 h-[84px] rounded-lg shrink-0 bg-[#EFE8DA]" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2"><p className="font-semibold tracking-wide">{r.ref}</p><p className="text-xs text-ink-soft">{when(r.created_at)}</p></div>
                    <p className="text-[15px]">{t?.name ?? "Design removed"} · {planName(r.plan, r.template_id)}</p>
                    <p className="text-[17px] font-semibold">{money(r.amount, r.currency)}</p>
                    <p className={`text-xs mt-0.5 ${r.status === "receipt_sent" ? "text-anaar font-semibold" : r.status === "paid" || r.status === "done" ? "text-emerald-700" : "text-ink-soft"}`}>{STATUS_LABEL[r.status as OrderStatus]}</p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[14px]">
                  <div><dt className="text-xs text-ink-soft">Name</dt><dd>{r.name}</dd></div>
                  <div><dt className="text-xs text-ink-soft">WhatsApp</dt><dd>{r.phone}</dd></div>
                  {r.occasion && <div><dt className="text-xs text-ink-soft">Occasion</dt><dd>{r.occasion}</dd></div>}
                  {r.event_date && <div><dt className="text-xs text-ink-soft">Event date</dt><dd>{r.event_date}</dd></div>}
                  {r.names_on_card && <div className="col-span-2"><dt className="text-xs text-ink-soft">Names on card</dt><dd>{r.names_on_card}</dd></div>}
                  {r.notes && <div className="col-span-2"><dt className="text-xs text-ink-soft">Notes</dt><dd className="whitespace-pre-wrap">{r.notes}</dd></div>}
                  <div className="col-span-2"><dt className="text-xs text-ink-soft">Came from</dt><dd>{r.source || "Unknown"}</dd></div>
                </dl>
                <form action={updateRequest} className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F1E8DA] mt-auto">
                  <input type="hidden" name="ref" value={r.ref} />
                  <a href={reply} target="_blank" rel="noreferrer" className="btn btn-sm bg-[#1FAF5A] text-white hover:bg-[#178a47]">WhatsApp them</a>
                  <select name="status" defaultValue={r.status} aria-label="Status" className="input !w-auto !py-1.5 text-sm">
                    {(Object.keys(STATUS_LABEL) as OrderStatus[]).map(k => <option key={k} value={k}>{STATUS_LABEL[k]}</option>)}
                  </select>
                  <input name="note" placeholder="Note for the team" defaultValue={r.admin_note ?? ""} className="input !w-auto flex-1 min-w-[140px] !py-1.5 text-sm" />
                  <button className="btn btn-dark btn-sm">Save</button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
