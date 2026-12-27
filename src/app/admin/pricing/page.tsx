import { requireStaff } from "@/lib/auth";
import { listTemplates } from "@/lib/repo";
import { listCoupons } from "@/lib/team";
import { PageHead, SectionHead } from "@/components/admin/PageHead";
import { DesignThumb } from "@/components/admin/DesignThumb";
import { MsgForm } from "@/components/admin/MsgForm";
import { bulkPrice, removeCoupon, savePrices, upsertCoupon } from "@/app/actions/team";

export default async function Pricing({ searchParams }: { searchParams: Promise<{ f?: string; q?: string }> }) {
  await requireStaff("pricing");
  const { f = "all", q = "" } = await searchParams;
  const all = listTemplates({ activeOnly: true });
  const list = all.filter(t => (f === "all" || t.format === f) && (!q || t.name.toLowerCase().includes(q.toLowerCase())));
  const coupons = listCoupons();
  const today = new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 10);
  const status = (c: (typeof coupons)[number]) => !c.active ? "Off" : c.ends && c.ends < today ? "Ended" : c.starts && c.starts > today ? "Starts " + c.starts : c.max_uses != null && c.used >= c.max_uses ? "Used up" : "Live";

  return (
    <div className="admin-page">
      <PageHead title="Prices and offers" sub="Change the price of any design, set all cards of one kind at once, and run discount codes or sales."
        help={<>Three tools in one place. <b>One price for a whole kind</b> changes every still card or every animated card in one go. <b>Discount codes and sales</b> take money off at checkout: a code is something you share (for example on Instagram) and customers type it; an automatic sale applies to everyone by itself. <b>Price of each design</b> lets you set a different price for any single design. Every change is saved in Activity.</>} />

      <div className="grid xl:grid-cols-[1fr_1.4fr] gap-4">
        <section className="panel p-5">
          <SectionHead title="One price for a whole kind" sub="Sets the same price on every still card, or every animated card."
            help={<>Use this when you change your price list, for example all animated cards to Rs 2,500. It overwrites the price of every design of that kind, hidden ones too. To give one design a different price afterwards, change it in the table further down.</>} />
          <MsgForm action={bulkPrice} button="Apply to all" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="field"><span>Kind</span><select className="input" name="format"><option value="static">Still cards</option><option value="animated">Animated cards</option></select></label>
            <label className="field"><span>Rs</span><input className="input" type="number" name="pkr" min={1} placeholder="1500" required /></label>
            <label className="field"><span>$</span><input className="input" type="number" name="usd" min={1} placeholder="12" required /></label>
          </MsgForm>
        </section>

        <section className="panel p-5">
          <SectionHead title="New discount code or sale" sub="Money off at checkout, with a code or automatically."
            help={<><b>Code</b>: the word customers type at checkout, like EID20. <b>Off</b>: how much, as a percentage or a fixed rupee amount. <b>Applies to</b>: every design, one kind, or a single design. <b>Starts / Ends</b>: leave empty to start now and never end. <b>Max uses</b>: stop after this many orders. Tick <b>Automatic sale</b> to take the discount off for everyone without a code: the shop and checkout show the lower price by themselves.</>} />
          <MsgForm action={upsertCoupon} button="Save offer" className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <label className="field col-span-2"><span>Code customers type</span><input className="input uppercase" name="code" placeholder="EID20" required /></label>
            <label className="field"><span>Amount off</span><input className="input" type="number" name="value" min={1} placeholder="20" required /></label>
            <label className="field"><span>As</span><select className="input" name="kind"><option value="percent">% off</option><option value="amount">Rs off</option></select></label>
            <label className="field col-span-2"><span>Applies to</span><select className="input" name="applies"><option value="all">Every design</option><option value="static">Still cards</option><option value="animated">Animated cards</option>{all.map(t => <option key={t.slug} value={t.slug}>Only {t.name}</option>)}</select></label>
            <label className="field col-span-2"><span>Note for the team (optional)</span><input className="input" name="label" placeholder="Eid campaign on Instagram" /></label>
            <label className="field col-span-2 md:col-span-1"><span>Starts</span><input className="input" type="date" name="starts" /></label>
            <label className="field col-span-2 md:col-span-1"><span>Ends</span><input className="input" type="date" name="ends" /></label>
            <label className="field col-span-1"><span>Max uses</span><input className="input" type="number" name="max_uses" min={1} placeholder="No limit" /></label>
            <label className="col-span-1 flex items-center gap-2 text-[15px] self-end pb-3"><input type="checkbox" name="auto" className="w-4 h-4 accent-anaar" /> Automatic sale</label>
          </MsgForm>
        </section>
      </div>

      <section className="panel p-5 mt-4 overflow-x-auto">
        <SectionHead title="Discount codes and sales" sub="Live means customers can use it right now." />
        {coupons.length === 0 ? <p className="text-ink-soft text-[15px]">No offers yet.</p> : (
          <table className="w-full text-[14.5px] min-w-[700px]">
            <thead><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium pb-2">Code</th><th className="font-medium pb-2">Discount</th><th className="font-medium pb-2">On</th><th className="font-medium pb-2">Dates</th><th className="font-medium pb-2">Used</th><th className="font-medium pb-2">Status</th><th /></tr></thead>
            <tbody>{coupons.map(c => (
              <tr key={c.id} className="border-t border-[#F1E8DA]">
                <td className="py-2 pr-3"><b className="font-semibold tracking-wide">{c.code}</b>{c.auto ? <span className="ml-2 text-xs bg-gota/40 rounded-full px-2 py-0.5">automatic</span> : null}{c.label && <p className="text-xs text-ink-soft">{c.label}</p>}</td>
                <td className="py-2 pr-3">{c.kind === "percent" ? `${c.value}%` : `Rs ${c.value.toLocaleString()}`}</td>
                <td className="py-2 pr-3">{c.applies === "all" ? "Everything" : c.applies === "static" ? "Still cards" : c.applies === "animated" ? "Animated cards" : all.find(t => t.slug === c.applies)?.name ?? c.applies}</td>
                <td className="py-2 pr-3 text-ink-soft whitespace-nowrap">{c.starts || "now"} → {c.ends || "no end"}</td>
                <td className="py-2 pr-3 tabular-nums">{c.used}{c.max_uses ? ` / ${c.max_uses}` : ""}</td>
                <td className="py-2 pr-3"><span className={status(c) === "Live" ? "text-emerald-700" : "text-ink-soft"}>{status(c)}</span></td>
                <td className="py-2 text-right"><form action={removeCoupon}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="code" value={c.code} /><button className="text-sm text-anaar hover:underline">Delete</button></form></td>
              </tr>))}</tbody>
          </table>)}
      </section>

      <section className="panel p-5 mt-4">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <SectionHead title="Price of each design" sub="Change any price, then press Save at the bottom."
            help={<><b>Rs</b> and <b>$</b> are the prices in Pakistan and abroad. <b>Was</b> is optional: fill it to show the old price crossed out next to the new one, like a sale tag. Leave it empty for no sale tag. Use the filter to find a design by name.</>} />
          <form className="flex flex-wrap gap-2">
            <select name="f" defaultValue={f} className="input !w-auto !py-1.5 text-sm"><option value="all">All kinds</option><option value="static">Still cards</option><option value="animated">Animated cards</option></select>
            <input name="q" defaultValue={q} placeholder="Search a design" className="input !w-48 !py-1.5 text-sm" />
            <button className="btn btn-ghost btn-sm">Show</button>
          </form>
        </div>
        <MsgForm action={savePrices} button={`Save ${list.length} prices`}>
          <div className="overflow-x-auto max-h-[70vh] overflow-y-auto">
            <table className="w-full text-[14px] min-w-[680px]">
              <thead className="sticky top-0 bg-[#FBF8F2] z-10"><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium py-2">Design</th><th className="font-medium py-2">Kind</th><th className="font-medium py-2">Rs</th><th className="font-medium py-2">Was Rs</th><th className="font-medium py-2">$</th><th className="font-medium py-2">Was $</th></tr></thead>
              <tbody>{list.map(t => (
                <tr key={t.id} className="border-t border-[#F1E8DA]">
                  <td className="py-1.5 pr-3"><div className="flex items-center gap-3"><DesignThumb slug={t.slug} image={t.art?.image} className="w-9 h-[54px] rounded-md shrink-0 bg-[#EFE8DA]" /><a href={`/admin/templates/${t.id}`} className="hover:underline font-medium">{t.name}</a></div></td>
                  <td className="py-1.5 pr-3 text-ink-soft">{t.format === "static" ? "Still" : "Animated"}</td>
                  <td className="py-1.5 pr-2"><input className="input !py-1 !w-24 min-w-[80px]" type="number" min={0} name={`pkr_${t.id}`} defaultValue={t.pricePkr} /></td>
                  <td className="py-1.5 pr-2"><input className="input !py-1 !w-24 min-w-[80px]" type="number" min={0} name={`cpkr_${t.id}`} defaultValue={t.comparePkr ?? ""} /></td>
                  <td className="py-1.5 pr-2"><input className="input !py-1 !w-20" type="number" min={0} name={`usd_${t.id}`} defaultValue={t.priceUsd} /></td>
                  <td className="py-1.5"><input className="input !py-1 !w-20" type="number" min={0} name={`cusd_${t.id}`} defaultValue={t.compareUsd ?? ""} /></td>
                </tr>))}</tbody>
            </table>
          </div>
        </MsgForm>
      </section>
    </div>
  );
}
