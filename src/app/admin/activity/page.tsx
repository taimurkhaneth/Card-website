import { requireAdmin } from "@/lib/auth";
import { listAudit } from "@/lib/team";
import { PageHead } from "@/components/admin/PageHead";

export default async function Activity() {
  await requireAdmin();
  const rows = listAudit(300);
  return (
    <div className="p-5 sm:p-8 max-w-[1100px]">
      <PageHead title="Activity" sub="Every change made in the admin, and who made it. The latest 300." />
      <section className="panel p-5 overflow-x-auto">
        {rows.length === 0 ? <p className="text-ink-soft">Nothing yet. Changes to payments, designs, prices, offers, team and settings show up here.</p> : (
          <table className="w-full text-[14.5px] min-w-[620px]">
            <thead><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium pb-2">When</th><th className="font-medium pb-2">Who</th><th className="font-medium pb-2">Area</th><th className="font-medium pb-2">What changed</th></tr></thead>
            <tbody>{rows.map(r => (
              <tr key={r.id} className="border-t border-[#F1E8DA] align-top">
                <td className="py-2 pr-3 whitespace-nowrap text-ink-soft">{new Date(r.ts).toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" })}</td>
                <td className="py-2 pr-3 whitespace-nowrap">{r.user_name}</td><td className="py-2 pr-3">{r.action}</td><td className="py-2">{r.detail}</td>
              </tr>))}</tbody>
          </table>)}
      </section>
    </div>
  );
}
