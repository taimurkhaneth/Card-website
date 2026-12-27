import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { listOrders } from "@/lib/repo";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";
import { approveOrder, rejectOrder } from "@/app/actions/admin";
import { PLAN_LABEL } from "@/lib/defaults";

const TABS = [["pending", "To check"], ["approved", "Confirmed"], ["rejected", "Rejected"], ["", "All"]] as const;
const METHOD: Record<string, string> = { bank: "Bank transfer", jazzcash: "JazzCash", easypaisa: "Easypaisa", intl: "International" };

export default async function Orders({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  await requireStaff("orders");
  const { s = "pending" } = await searchParams;
  const orders = listOrders(s || undefined);
  return (
    <div className="admin-page">
      <PageHead title="Payments" help={<>When a customer pays by bank, JazzCash or Easypaisa, they send the transaction ID or a receipt. Check that the money really arrived in your account, then press <b>Confirm</b>: their card goes live and gets its short link. If you can&apos;t find the money, <b>Reject</b> it with a short note; the customer sees the note.</>} sub="Check each payment against your bank or wallet, then confirm it. The card goes live straight away." />
      <div className="flex gap-2 mb-6 flex-wrap">
        {TABS.map(([k, l]) => (
          <Link key={k} href={`/admin/orders?s=${k}`} className={`px-4 py-2 rounded-full text-[15px] ${s === k ? "bg-kohl text-white" : "bg-white ring-1 ring-[#E6D0C9]"}`}>{l}</Link>
        ))}
      </div>
      {orders.length === 0 ? <div className="panel p-10 text-center text-ink-soft">No payments here.</div> : (
        <div className="grid gap-4">
          {orders.map(o => (
            <article key={o.id} className="panel p-5 grid md:grid-cols-[1fr_auto] gap-5">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <p className="font-display text-2xl">{money(o.amount, o.currency)}</p>
                  <p className="text-ink-soft">{o.ref}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${o.status === "approved" ? "bg-[#E6EEDB] text-mehndi" : o.status === "rejected" ? "bg-[#F6DDE2] text-anaar" : "bg-[#F3E9DA] text-[#7A5A1E]"}`}>{o.status}</span>
                </div>
                <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-1.5 mt-3 text-[15px]">
                  <D k="Customer" v={`${o.user_name} (${o.user_email}${o.user_phone ? `, ${o.user_phone}` : ""})`} />
                  <D k="Card" v={<a className="text-anaar hover:underline" href={`/i/${o.invitation_slug}`} target="_blank" rel="noreferrer">{o.invitation_title}</a>} />
                  <D k="Plan" v={`${PLAN_LABEL[o.plan]}${o.setup ? " with set-up" : ""}`} />
                  <D k="Method" v={METHOD[o.method] || o.method} />
                  <D k="Paid by" v={o.payer_name || "Not given"} />
                  <D k="Transaction ID" v={o.txn_id || "Not given"} />
                  <D k="Sent" v={new Date(o.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })} />
                  {o.admin_note && <D k="Note" v={o.admin_note} />}
                </dl>
                {o.receipt && (
                  <a href={o.receipt} target="_blank" rel="noreferrer" className="inline-block mt-3">
                    {o.receipt.endsWith(".pdf") ? <span className="text-anaar">Open receipt (PDF)</span>
                      // eslint-disable-next-line @next/next/no-img-element
                      : <img src={o.receipt} alt="Payment receipt" className="h-32 rounded-lg ring-1 ring-[#E2D8C2]" />}
                  </a>
                )}
              </div>
              {o.status === "pending" && (
                <div className="md:w-64 grid gap-2 content-start">
                  <form action={approveOrder} className="grid gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <button className="btn btn-primary">Confirm and make live</button>
                  </form>
                  <form action={rejectOrder} className="grid gap-2">
                    <input type="hidden" name="id" value={o.id} />
                    <input name="note" className="input text-sm" placeholder="Reason shown to customer" />
                    <button className="btn btn-ghost">Reject</button>
                  </form>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

function D({ k, v }: { k: string; v: React.ReactNode }) {
  return <div className="flex gap-2"><dt className="text-ink-soft shrink-0">{k}:</dt><dd className="min-w-0 break-words">{v}</dd></div>;
}
