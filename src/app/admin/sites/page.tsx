import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { allSites } from "@/lib/sites";
import { siteTitle } from "@/lib/sites/names";
import { siteReport } from "@/lib/sites/report";
import { PageHead } from "@/components/admin/PageHead";

export const dynamic = "force-dynamic";

export default async function Sites() {
  await requireStaff("sites");
  const sites = allSites();
  return (
    <div className="p-5 sm:p-8 max-w-[1300px]">
      <PageHead title="Websites" sub="Wedding and birthday websites, and who has replied to each." />
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[760px]">
          <thead><tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]"><th className="font-medium p-4">Website</th><th className="font-medium">Type</th><th className="font-medium">Families</th><th className="font-medium">Replied</th><th /></tr></thead>
          <tbody>
            {sites.map(s => {
              const r = siteReport(s);
              return (
                <tr key={s.slug} className="border-b border-[#F3E6E0] last:border-0">
                  <td className="p-4"><p className="font-semibold">{siteTitle(s)}</p><p className="text-sm text-ink-soft">/w/{s.slug}{s.hidden ? " · hidden" : ""}</p></td>
                  <td>{s.sample ? "Sample" : "Client"} · {s.kid ? "Birthday" : "Wedding"}</td>
                  <td>{s.families.length}</td><td>{r.replied}</td>
                  <td className="pr-4 text-right"><Link href={`/admin/sites/${s.slug}`} className="btn btn-ghost btn-sm">See replies</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
