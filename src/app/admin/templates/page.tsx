import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { listTemplates, templateUsage } from "@/lib/repo";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";
import { DesignThumb } from "@/components/admin/DesignThumb";
import { toggleTemplate } from "@/app/actions/admin";

const KINDS: [string, string][] = [["all", "All"], ["static", "Still cards"], ["animated", "Animated cards"]];
const SHOW: [string, string][] = [["all", "In shop and hidden"], ["on", "In shop"], ["off", "Hidden"], ["featured", "On home page"]];

export default async function Templates({ searchParams }: { searchParams: Promise<{ k?: string; s?: string; q?: string; o?: string }> }) {
  await requireStaff("designs");
  const { k = "all", s = "on", q = "", o = "all" } = await searchParams;
  const all = listTemplates();
  const usage = templateUsage();
  const occasions = Array.from(new Set(all.map(t => t.occasion || t.category).filter(Boolean))).sort();
  const list = all.filter(t => (k === "all" || t.format === k) && (s === "all" || (s === "on" ? t.active : s === "off" ? !t.active : t.featured))
    && (o === "all" || (t.occasion || t.category) === o) && (!q || `${t.name} ${t.tagline} ${t.slug}`.toLowerCase().includes(q.toLowerCase())));
  const link = (p: Record<string, string>) => `/admin/templates?${new URLSearchParams({ k, s, q, o, ...p }).toString()}`;
  return (
    <div className="admin-page">
      <PageHead title="Designs" sub={`${all.filter(t => t.active).length} in the shop, ${all.filter(t => !t.active).length} hidden. Tap a design to change its name, words, price or picture settings.`}
        help={<>Every card customers can choose. <b>In shop</b> decides if customers can see it. <b>Home page</b> puts it in the featured row on the front page. <b>Cards</b> shows how many customers have used it. Tap a design to open its own page, where you see it exactly as customers do and can edit everything about it.</>}
        action={<Link href="/admin/templates/new" className="btn btn-primary">Add a design</Link>} />

      <div className="panel p-3 sm:p-4 mb-4 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-full bg-[#F1EADC] p-1">{KINDS.map(([v, l]) => <Link key={v} href={link({ k: v })} className={`px-3.5 py-1.5 rounded-full text-sm ${k === v ? "bg-kohl text-white" : "text-ink-soft hover:text-kohl"}`}>{l}</Link>)}</div>
        <form className="flex flex-wrap gap-2 ml-auto">
          <input type="hidden" name="k" value={k} />
          <select name="o" defaultValue={o} className="input !w-auto !py-1.5 text-sm" aria-label="Occasion"><option value="all">Every occasion</option>{occasions.map(x => <option key={x} value={x}>{x}</option>)}</select>
          <select name="s" defaultValue={s} className="input !w-auto !py-1.5 text-sm" aria-label="Shown">{SHOW.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          <input name="q" defaultValue={q} placeholder="Search by name" className="input !w-48 !py-1.5 text-sm" />
          <button className="btn btn-dark btn-sm">Show</button>
        </form>
      </div>

      <p className="text-sm text-ink-soft mb-3">{list.length} {list.length === 1 ? "design" : "designs"}</p>
      <ul className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(150px, 44vw), 1fr))" }}>
        {list.map(t => (
          <li key={t.id} className={`panel overflow-hidden flex flex-col ${t.active ? "" : "opacity-70"}`}>
            <Link href={`/admin/templates/${t.id}`} className="block relative group">
              <DesignThumb slug={t.slug} image={t.art?.image} colors={[t.palette.bg, t.palette.accent, t.palette.ink]} className="w-full aspect-[2/3] bg-[#EFE8DA]" />
              <span className="absolute top-2 left-2 text-[11px] font-semibold rounded-full bg-white/90 px-2 py-0.5">{t.format === "animated" ? "Animated" : "Still"}</span>
              {!t.active && <span className="absolute top-2 right-2 text-[11px] font-semibold rounded-full bg-kohl text-white px-2 py-0.5">Hidden</span>}
              <span className="absolute inset-0 grid place-items-center bg-kohl/0 group-hover:bg-kohl/35 transition"><span className="opacity-0 group-hover:opacity-100 btn btn-sm bg-white text-kohl">Open and edit</span></span>
            </Link>
            <div className="p-3 flex-1 flex flex-col gap-1">
              <Link href={`/admin/templates/${t.id}`} className="font-semibold leading-tight hover:text-anaar">{t.name}</Link>
              <p className="text-xs text-ink-soft">{t.occasion || t.category} · used by {usage[t.id] || 0}</p>
              <p className="text-[15px] font-semibold mt-auto pt-1">{money(t.pricePkr, "PKR")} {t.comparePkr ? <s className="text-ink-soft font-normal text-sm">{money(t.comparePkr, "PKR")}</s> : null}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-2 border-t border-[#F1E8DA] mt-1 text-xs">
                <Toggle slug={t.slug} field="active" on={t.active} label="In shop" />
                <Toggle slug={t.slug} field="featured" on={t.featured} label="Home page" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Toggle({ slug, field, on, label }: { slug: string; field: string; on: boolean; label: string }) {
  return (
    <form action={toggleTemplate} className="flex items-center gap-1.5">
      <input type="hidden" name="slug" value={slug} /><input type="hidden" name="field" value={field} />
      <button aria-pressed={on} aria-label={`${label}: ${on ? "on" : "off"}`} className={`w-9 h-5 rounded-full relative transition ${on ? "bg-mehndi" : "bg-[#E2CFC8]"}`}>
        <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${on ? "left-[18px]" : "left-0.5"}`} />
      </button>
      <span className="text-ink-soft whitespace-nowrap">{label}</span>
    </form>
  );
}
