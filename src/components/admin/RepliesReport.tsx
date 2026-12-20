import type { WeddingSite } from "@/lib/sites/types";
import { siteReport } from "@/lib/sites/report";

/** Who is coming: a summary per event, then every invited family. Used by the admin and by the host's private link. */
export function RepliesReport({ site }: { site: WeddingSite }) {
  const { fams, events, replied } = siteReport(site);
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="panel p-5"><p className="text-sm text-ink-soft">Families replied</p><p className="text-[34px] font-display leading-tight">{replied} <span className="text-[18px] text-ink-soft">of {fams.length}</span></p></div>
        {events.map(e => (
          <div key={e.id} className="panel p-5">
            <p className="text-sm text-ink-soft">{e.name}</p>
            <p className="text-[34px] font-display leading-tight">{e.guests} <span className="text-[18px] text-ink-soft">guests coming</span></p>
            <p className="text-sm mt-1">{e.yes} {e.yes === 1 ? "family" : "families"} yes · {e.no} no · {e.waiting} waiting · {e.seats} seats offered</p>
          </div>
        ))}
      </div>
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[760px]">
          <thead>
            <tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]">
              <th className="font-medium p-4">Family</th><th className="font-medium">Seats</th>
              {site.events.map(e => <th key={e.id} className="font-medium">{e.name}</th>)}
              <th className="font-medium">Message</th><th className="font-medium pr-4">Last reply</th>
            </tr>
          </thead>
          <tbody>
            {fams.map(f => (
              <tr key={f.slug} className="border-b border-[#F3E6E0] last:border-0 align-top">
                <td className="p-4"><p className="font-semibold">{f.name}</p>{f.contact && <p className="text-sm text-ink-soft">{f.contact}</p>}</td>
                <td className="py-4">{f.seats}</td>
                {site.events.map(e => {
                  if (!f.events.includes(e.id)) return <td key={e.id} className="py-4 text-ink-soft/60">–</td>;
                  const r = f.replies[e.id];
                  return <td key={e.id} className="py-4">{!r ? <span className="text-ink-soft">Waiting</span> : r.status === "yes" ? <span className="text-[#2F6B3A] font-semibold">Yes, {r.count}</span> : <span className="text-[#A2413A]">No</span>}</td>;
                })}
                <td className="py-4 max-w-[280px] text-[14px]">{f.message}</td>
                <td className="py-4 pr-4 text-sm text-ink-soft whitespace-nowrap">{f.updated ? new Date(f.updated).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-ink-soft">“–” means the family is not invited to that event.</p>
    </div>
  );
}
