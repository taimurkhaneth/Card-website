import { requireStaff } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { queueStats, recentMessages } from "@/lib/wa";
import { PageHead } from "@/components/admin/PageHead";
import { MsgForm } from "@/components/admin/MsgForm";
import { CompanyWa } from "@/components/admin/CompanyWa";
import { adminCancel, adminRetry, saveWaSettings } from "@/app/actions/wa";

export const dynamic = "force-dynamic";
const when = (d: string | null) => d ? new Date(d).toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "short", timeStyle: "short" }) : "";

export default async function WhatsApp() {
  const me = await requireStaff("marketing");
  const s = getSettings();
  const all = queueStats(), company = queueStats({ session: "company" });
  const rows = recentMessages(80);
  return (
    <div className="admin-page">
      <PageHead title="WhatsApp" help={<>Link your business WhatsApp once by scanning a code with your phone, like WhatsApp Web. After that the site can send invitations for customers who choose &ldquo;send from Noor-e-Rasm&rdquo;, and your marketing messages. The limits stop WhatsApp from blocking your number for sending too fast.</>} sub="The business number that sends invitations for customers and your marketing messages." />
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-4">
        <section className="panel p-5">
          <h2 className="font-semibold mb-1">Business number</h2>
          <p className="text-sm text-ink-soft mb-4">Link the phone that has your business WhatsApp. It stays linked until you disconnect it.</p>
          {me.role === "admin" ? <CompanyWa /> : <p className="text-sm text-ink-soft">Only the owner can link or unlink the business number.</p>}
        </section>
        <section className="panel p-5">
          <h2 className="font-semibold mb-1">Sending limits</h2>
          <p className="text-sm text-ink-soft mb-4">WhatsApp can block numbers that send too much too fast. Slow and steady keeps your number safe.</p>
          {me.role === "admin" ? (
            <MsgForm action={saveWaSettings} className="grid grid-cols-2 gap-3">
              <label className="field"><span>Messages per day, per number</span><input className="input" type="number" name="wa_daily_cap" min={10} max={1000} defaultValue={s.wa_daily_cap} /></label>
              <label className="field"><span>Seconds between messages</span><input className="input" type="number" name="wa_gap_seconds" min={8} max={300} defaultValue={s.wa_gap_seconds} /></label>
              <label className="col-span-2 flex items-center gap-2 text-[15px]"><input type="checkbox" name="wa_company_for_customers" defaultChecked={s.wa_company_for_customers === "on"} /> Customers can choose to send from the business number</label>
            </MsgForm>
          ) : <p className="text-[15px]">{s.wa_daily_cap} a day, {s.wa_gap_seconds} seconds apart.</p>}
        </section>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        {([["Waiting", all.queued + all.sending], ["Sent", all.sent], ["Not delivered", all.failed], ["From business number", company.sent]] as const).map(([l, v]) => (
          <div key={l} className="panel p-4"><p className="text-sm text-ink-soft">{l}</p><p className="font-display text-3xl leading-none mt-1">{v}</p></div>))}
      </div>

      <section className="panel p-5 mt-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h2 className="font-semibold">Latest messages</h2>
          <div className="flex gap-2">
            <form action={adminRetry}><button className="btn btn-ghost btn-sm" disabled={!all.failed}>Try failed ones again</button></form>
            <form action={adminCancel}><input type="hidden" name="session" value="company" /><button className="btn btn-ghost btn-sm" disabled={!company.queued}>Cancel waiting (business number)</button></form>
          </div>
        </div>
        {rows.length === 0 ? <p className="text-ink-soft text-[15px]">No messages yet.</p> : (
          <table className="w-full text-[14px] min-w-[760px]">
            <thead><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium pb-2">To</th><th className="font-medium pb-2">From</th><th className="font-medium pb-2">Type</th><th className="font-medium pb-2">Message</th><th className="font-medium pb-2">Status</th></tr></thead>
            <tbody>{rows.map(r => (
              <tr key={r.id} className="border-t border-[#F1E8DA] align-top">
                <td className="py-2 pr-3 whitespace-nowrap">{r.to_name || "—"}<p className="text-xs text-ink-soft">+{r.to_phone}</p></td>
                <td className="py-2 pr-3 whitespace-nowrap">{r.session === "company" ? "Business" : "Customer's own"}</td>
                <td className="py-2 pr-3">{r.kind === "guest" ? "Invitation" : r.kind === "campaign" ? "Marketing" : "Test"}</td>
                <td className="py-2 pr-3 max-w-[340px]"><p className="line-clamp-2 text-ink-soft">{r.body}</p></td>
                <td className="py-2 whitespace-nowrap"><span className={r.status === "sent" ? "text-emerald-700" : r.status === "failed" ? "text-anaar" : ""}>{r.status === "sent" ? `Sent ${when(r.sent_at)}` : r.status === "failed" ? "Not delivered" : "Waiting"}</span>{r.error && <p className="text-xs text-ink-soft max-w-[200px] whitespace-normal">{r.error}</p>}</td>
              </tr>))}</tbody>
          </table>)}
      </section>
    </div>
  );
}
