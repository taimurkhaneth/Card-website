import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { listInvitations } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";
import { DesignThumb } from "@/components/admin/DesignThumb";
import { adminSetPlan, adminSetStatus } from "@/app/actions/admin";
import { AutoSubmitSelect } from "@/components/admin/AutoSubmitSelect";

export default async function Invitations({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireStaff("invitations");
  const { q = "" } = await searchParams;
  const all = listInvitations();
  const list = q ? all.filter(i => `${i.title} ${i.owner} ${i.owner_email} ${i.slug}`.toLowerCase().includes(q.toLowerCase())) : all;
  return (
    <div className="admin-page">
      <PageHead title="Cards" help={<>Every card customers have made, paid or not. Open one to see it, change its plan by hand (for example after a cash payment), or pause it so guests can&apos;t open it.</>} sub="Every card customers have made. You can change a plan by hand, for example after a cash payment."
        action={<form><input name="q" defaultValue={q} placeholder="Search cards or customers" className="input !w-72" /></form>} />
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[980px]">
          <thead>
            <tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]">
              <th className="font-medium p-4">Card</th><th className="font-medium">Customer</th><th className="font-medium">Design</th><th className="font-medium">Plan</th><th className="font-medium">Status</th><th className="font-medium">Opens</th><th className="font-medium">Guests</th><th className="font-medium">Replies</th><th />
            </tr>
          </thead>
          <tbody>
            {list.map(i => (
              <tr key={String(i.id)} className="border-b border-[#F3E6E0] last:border-0">
                <td className="p-4"><div className="flex items-center gap-3"><DesignThumb slug={String(i.template_slug)} className="w-10 h-[60px] rounded-md shrink-0 bg-[#EFE8DA]" /><div><p className="font-semibold">{String(i.title)}</p><p className="text-sm text-ink-soft">/i/{String(i.slug)}</p></div></div></td>
                <td><p>{String(i.owner)}</p><p className="text-sm text-ink-soft">{String(i.owner_email)}</p></td>
                <td>{String(i.template)}</td>
                <td>
                  <AutoSubmitSelect action={adminSetPlan} id={String(i.id)} name="plan" value={String(i.plan)}
                    options={[["none", "Not activated"], ["basic", "Invitation"], ["guests", "Guest list"]]} />
                </td>
                <td>
                  <AutoSubmitSelect action={adminSetStatus} id={String(i.id)} name="status" value={String(i.status)}
                    options={[["draft", "Draft"], ["live", "Live"], ["paused", "Paused"]]} />
                </td>
                <td>{Number(i.views)}</td><td>{Number(i.guests)}</td><td>{Number(i.rsvps)}</td>
                <td className="pr-4 text-right whitespace-nowrap">
                  <Link href={`/dashboard/invitations/${String(i.id)}`} className="btn btn-ghost btn-sm">Open editor</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="p-8 text-center text-ink-soft">No cards found.</p>}
      </div>
    </div>
  );
}
