import { requireStaff } from "@/lib/auth";
import { db } from "@/lib/db";
import { optOutCount, waStatus } from "@/lib/wa";
import { PageHead } from "@/components/admin/PageHead";
import { MsgForm } from "@/components/admin/MsgForm";
import { CampaignForm } from "@/components/admin/CampaignForm";
import { addOptOut, adminCancel } from "@/app/actions/wa";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Marketing() {
  await requireStaff("marketing");
  const wa = await waStatus("company");
  const camps = db().prepare(`SELECT c.*, SUM(m.status = 'sent') sent, SUM(m.status = 'failed') failed, SUM(m.status IN ('queued','sending')) waiting
    FROM wa_campaigns c LEFT JOIN wa_messages m ON m.owner_id = c.id GROUP BY c.id ORDER BY c.created_at DESC LIMIT 50`).all() as { id: string; name: string; audience: string; total: number; created_by: string; created_at: string; sent: number; failed: number; waiting: number }[];
  const opts = optOutCount();
  return (
    <div className="admin-page">
      <PageHead title="Marketing" help={<>Send a WhatsApp message to a group of customers from your business number, for example an Eid offer to everyone who started a card but didn&apos;t pay. Messages go out slowly, one at a time, to keep your number safe. Anyone who replies STOP is removed for good.</>} sub="Send offers and news to your customers on WhatsApp, from the business number." />
      {wa.state !== "ready" && <p className="panel p-4 mb-4 text-[15px] ring-2 ring-gota/60">The business WhatsApp isn&apos;t connected. Messages you send here will wait until you <Link href="/admin/whatsapp" className="underline">connect it</Link>.</p>}
      <section className="panel p-5"><h2 className="font-semibold mb-4">New message</h2><CampaignForm /></section>
      <section className="panel p-5 mt-4 overflow-x-auto">
        <h2 className="font-semibold mb-3">Sent campaigns</h2>
        {camps.length === 0 ? <p className="text-ink-soft text-[15px]">None yet.</p> : (
          <table className="w-full text-[14.5px] min-w-[600px]">
            <thead><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium pb-2">Campaign</th><th className="font-medium pb-2">People</th><th className="font-medium pb-2">Sent</th><th className="font-medium pb-2">Waiting</th><th className="font-medium pb-2">Not delivered</th><th /></tr></thead>
            <tbody>{camps.map(c => (
              <tr key={c.id} className="border-t border-[#F1E8DA]">
                <td className="py-2 pr-3"><p className="font-medium">{c.name}</p><p className="text-xs text-ink-soft">{new Date(c.created_at).toLocaleDateString("en-GB", { dateStyle: "medium" })} by {c.created_by}</p></td>
                <td className="py-2 tabular-nums">{c.total}</td><td className="py-2 tabular-nums text-emerald-700">{c.sent ?? 0}</td><td className="py-2 tabular-nums">{c.waiting ?? 0}</td><td className="py-2 tabular-nums text-anaar">{c.failed ?? 0}</td>
                <td className="py-2 text-right">{(c.waiting ?? 0) > 0 && <form action={adminCancel}><input type="hidden" name="kind" value="campaign" /><button className="text-sm text-anaar hover:underline">Stop all waiting</button></form>}</td>
              </tr>))}</tbody>
          </table>)}
      </section>
      <section className="panel p-5 mt-4">
        <h2 className="font-semibold mb-1">People who asked not to be messaged</h2>
        <p className="text-sm text-ink-soft mb-3">They&apos;re left out of every campaign. Add a number by hand if someone asks you directly.</p>
        <MsgForm action={addOptOut} button="Add" className="flex flex-wrap items-end gap-3"><label className="field"><span>Phone</span><input className="input !w-56" name="phone" placeholder="0300 1234567" /></label></MsgForm>
        <p className="mt-3 text-sm">{opts} {opts === 1 ? "person has" : "people have"} asked not to be messaged. For privacy their numbers are stored scrambled, so they can be checked but not listed.</p>
      </section>
    </div>
  );
}
