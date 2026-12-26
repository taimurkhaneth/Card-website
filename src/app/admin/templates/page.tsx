import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { listTemplates, templateUsage } from "@/lib/repo";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";
import { toggleTemplate } from "@/app/actions/admin";
import { TemplateSwatch } from "@/components/admin/TemplateSwatch";

export default async function Templates() {
  await requireStaff("designs");
  const list = listTemplates();
  const usage = templateUsage();
  return (
    <div className="p-5 sm:p-8 max-w-[1300px]">
      <PageHead title="Designs" sub="Add new designs, change prices, or hide a design from the shop." action={<Link href="/admin/templates/new" className="btn btn-primary">Add a design</Link>} />
      <div className="panel overflow-x-auto">
        <table className="w-full text-[15px] min-w-[860px]">
          <thead>
            <tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]">
              <th className="font-medium p-4">Design</th><th className="font-medium">Category</th><th className="font-medium">Layout</th><th className="font-medium">Price</th><th className="font-medium">Cards</th><th className="font-medium">In shop</th><th className="font-medium">Featured</th><th />
            </tr>
          </thead>
          <tbody>
            {list.map(t => (
              <tr key={t.id} className="border-b border-[#F3E6E0] last:border-0">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <TemplateSwatch palette={t.palette} />
                    <div>
                      <Link href={`/admin/templates/${t.id}`} className="font-semibold hover:text-anaar">{t.name}</Link>
                      <p className="text-sm text-ink-soft">/{t.slug}</p>
                    </div>
                  </div>
                </td>
                <td>{t.category}</td>
                <td className="capitalize">{t.layout}</td>
                <td>{money(t.pricePkr, "PKR")}<span className="text-ink-soft text-sm"> / {money(t.priceUsd, "USD")}</span></td>
                <td>{usage[t.id] || 0}</td>
                <td><Toggle slug={t.slug} field="active" on={t.active} /></td>
                <td><Toggle slug={t.slug} field="featured" on={t.featured} /></td>
                <td className="pr-4 text-right"><Link href={`/admin/templates/${t.id}`} className="btn btn-ghost btn-sm">Edit</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Toggle({ slug, field, on }: { slug: string; field: string; on: boolean }) {
  return (
    <form action={toggleTemplate}>
      <input type="hidden" name="slug" value={slug} /><input type="hidden" name="field" value={field} />
      <button aria-pressed={on} aria-label={`${field} ${on ? "on" : "off"}`} className={`w-11 h-6 rounded-full relative transition ${on ? "bg-mehndi" : "bg-[#E2CFC8]"}`}>
        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${on ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </form>
  );
}
