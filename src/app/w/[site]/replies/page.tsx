import { notFound } from "next/navigation";
import { anySite } from "@/lib/sites";
import { siteTitle } from "@/lib/sites/names";
import { hostKey } from "@/lib/sites/report";
import { RepliesReport } from "@/components/admin/RepliesReport";

export const dynamic = "force-dynamic";
export const metadata = { title: "Replies", robots: { index: false, follow: false } };

/** The host's private page: who is coming, from a link only the host has. */
export default async function HostReplies({ params, searchParams }: { params: Promise<{ site: string }>; searchParams: Promise<{ k?: string }> }) {
  const [{ site }, { k }] = await Promise.all([params, searchParams]);
  const s = anySite(site);
  if (!s || !k || k !== hostKey(s.slug)) notFound();
  return (
    <main className="min-h-svh bg-[#F6F2EA] p-5 sm:p-10">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-sm text-ink-soft">Noor-e-Rasm · private replies page</p>
        <div className="flex flex-wrap items-end justify-between gap-4 mt-1 mb-8">
          <h1 className="font-display text-[38px] leading-tight">{siteTitle(s)}</h1>
          <a href={`/w/${s.slug}/replies/csv?k=${k}`} className="btn btn-ghost btn-sm">Download Excel</a>
        </div>
        <RepliesReport site={s} />
        <p className="text-sm text-ink-soft mt-8">This page updates as families reply. Please keep the link private.</p>
      </div>
    </main>
  );
}
