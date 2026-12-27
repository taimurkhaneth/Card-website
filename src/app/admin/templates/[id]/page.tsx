import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listTemplates, templateById, templateUsage } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";
import { TemplateForm } from "@/components/admin/TemplateForm";
import { removeTemplate } from "@/app/actions/admin";

export default async function EditTemplate({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ created?: string; inuse?: string }> }) {
  await requireStaff("designs");
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const t = templateById(id);
  if (!t) notFound();
  const used = templateUsage()[t.id] || 0;
  return (
    <div className="admin-page">
      <p className="text-sm mb-3"><Link href="/admin/templates" className="underline">All designs</Link></p>
      <PageHead title={t.name} help={<>This design&apos;s own page. On the right you see it exactly as customers do. Change its name, words, price and whether it shows in the shop, then press <b>Save design</b>. A design used by customer cards can&apos;t be deleted, so hide it instead.</>} sub={used ? `Used by ${used} ${used === 1 ? "card" : "cards"}.` : "Not used by any card yet."}
        action={<div className="flex gap-2">
          <Link href={`/designs/${t.slug}`} target="_blank" className="btn btn-ghost btn-sm">View in shop</Link>
          {used === 0 && <form action={removeTemplate}><input type="hidden" name="id" value={t.id} /><button className="btn btn-ghost btn-sm text-anaar">Delete design</button></form>}
        </div>} />
      {sp.created && <p className="panel p-4 mb-5 text-mehndi">Design created.</p>}
      {sp.inuse && <p className="panel p-4 mb-5 text-anaar">This design is used by customer cards, so it cannot be deleted. Hide it from the shop instead.</p>}
      <TemplateForm t={t} all={listTemplates()} />
    </div>
  );
}
