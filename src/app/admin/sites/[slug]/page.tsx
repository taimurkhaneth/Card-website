import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { anySite } from "@/lib/sites";
import { siteTitle } from "@/lib/sites/names";
import { hostKey, hostLink } from "@/lib/sites/report";
import { PageHead } from "@/components/admin/PageHead";
import { RepliesReport } from "@/components/admin/RepliesReport";
import { MsgForm } from "@/components/admin/MsgForm";
import { linkFor } from "@/lib/links";
import { saveSiteLink } from "@/app/actions/team";

export const dynamic = "force-dynamic";

export default async function SiteReplies({ params }: { params: Promise<{ slug: string }> }) {
  await requireStaff("sites");
  const { slug } = await params;
  const s = anySite(slug);
  if (!s) notFound();
  return (
    <div className="p-5 sm:p-8 max-w-[1300px]">
      <p className="text-sm mb-3"><Link href="/admin/sites" className="underline">All Dawatnamas</Link></p>
      <PageHead title={siteTitle(s)} sub="Replies from every invited family."
        action={<div className="flex gap-2 flex-wrap">
          <a href={`/w/${s.slug}/replies/csv?k=${hostKey(s.slug)}`} className="btn btn-ghost btn-sm">Download Excel</a>
          <Link href={`/w/${s.slug}`} className="btn btn-ghost btn-sm">Open Dawatnama</Link>
        </div>} />
      <div className="panel p-5 mb-8">
        <p className="font-semibold">Private replies link for the host</p>
        <p className="text-sm text-ink-soft mt-1">Send this to the family who ordered the website. It shows only this website&rsquo;s replies, and needs no login.</p>
        <p className="mt-3 font-mono text-[14px] break-all bg-[#F6F2EA] rounded-lg p-3">https://noorerasm.com{hostLink(s.slug)}</p>
      </div>
      <div className="panel p-5 mb-8">
        <p className="font-semibold">Short link for the family</p>
        <p className="text-sm text-ink-soft mt-1">Guests open the Dawatnama at noorerasm.com/your-name. The /w/ link keeps working.</p>
        <MsgForm action={saveSiteLink} button="Save link" className="mt-3">
          <input type="hidden" name="site" value={s.slug} />
          <div className="flex items-center gap-2"><span className="text-ink-soft">noorerasm.com/</span><input name="name" className="input !w-64 font-mono text-sm" defaultValue={linkFor("site", s.slug) ?? ""} placeholder="ali-mahnoor" required /></div>
        </MsgForm>
      </div>
      <RepliesReport site={s} />
    </div>
  );
}
