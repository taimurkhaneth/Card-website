import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { eventsFor, invitationsForUser, templateById } from "@/lib/repo";
import { PLAN_LABEL } from "@/lib/defaults";
import { fmtDate } from "@/lib/format";
import { InviteThumb } from "@/components/dash/InviteThumb";

export const metadata = { title: "My invitations" };

export default async function Dashboard() {
  const u = await requireUser();
  const list = invitationsForUser(u.id).map(inv => ({ inv, t: templateById(inv.templateId)!, events: eventsFor(inv.id) }));
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-[40px] leading-tight">My invitations</h1>
          <p className="text-ink-soft">Salaam {u.name.split(" ")[0]}. Pick a card to edit it, add guests or see replies.</p>
        </div>
        <Link href="/designs" className="btn btn-primary">New invitation</Link>
      </div>
      {list.length === 0 ? (
        <div className="panel p-12 text-center">
          <p className="font-display text-3xl">No cards yet</p>
          <p className="text-ink-soft mt-2 mb-6">Choose a design to start. You can try it with your own names before paying.</p>
          <Link href="/designs" className="btn btn-primary">Choose a design</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map(({ inv, t, events }) => {
            const first = events.find(e => e.date);
            return (
              <Link key={inv.id} href={`/dashboard/invitations/${inv.id}`} className="panel overflow-hidden group hover:ring-2 hover:ring-anaar/40 transition">
                <div className="h-56 overflow-hidden border-b border-[#EADDE0] flex items-center">
                  <InviteThumb t={t} content={inv.content} events={events} />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-2xl leading-tight">{inv.title}</p>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${inv.plan === "none" ? "bg-[#F3E9DA] text-[#7A5A1E]" : inv.status === "paused" ? "bg-[#ECE9F3] text-ink-soft" : "bg-[#E6EEDB] text-mehndi"}`}>
                      {inv.plan === "none" ? "Draft" : inv.status === "paused" ? "Paused" : "Live"}
                    </span>
                  </div>
                  <p className="text-ink-soft text-[15px] mt-1">{t.name} design. {PLAN_LABEL[inv.plan]}.</p>
                  <p className="text-ink-soft text-[15px]">{first ? `First function ${fmtDate(first.date)}` : "No dates yet"}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
