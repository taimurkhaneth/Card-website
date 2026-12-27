import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { report, pruneVisits } from "@/lib/analytics";
import { getSetting } from "@/lib/repo";
import { PageHead } from "@/components/admin/PageHead";

export const dynamic = "force-dynamic";
const RANGES = [1, 7, 30, 90] as const;
const COUNTRY: Record<string, string> = { PK: "Pakistan", US: "United States", GB: "United Kingdom", AE: "UAE", SA: "Saudi Arabia", CA: "Canada", AU: "Australia", DE: "Germany", FR: "France", IT: "Italy", ES: "Spain", NL: "Netherlands", NO: "Norway", SE: "Sweden", QA: "Qatar", KW: "Kuwait", OM: "Oman", BH: "Bahrain", IN: "India", BD: "Bangladesh", TR: "Turkey", MY: "Malaysia", IE: "Ireland", BE: "Belgium", NZ: "New Zealand" };
const flag = (c: string) => /^[A-Z]{2}$/.test(c) ? String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0))) : "🌐";
const nf = (n: number) => n.toLocaleString("en-PK");
const time = (s: number) => s < 60 ? `${Math.round(s)}s` : `${Math.floor(s / 60)}m ${Math.round(s % 60)}s`;
const pct = (a: number, b: number) => (b ? Math.round(((a - b) / b) * 100) : a ? 100 : 0);

export default async function Analytics({ searchParams }: { searchParams: Promise<{ d?: string }> }) {
  await requireStaff("analytics");
  const d = Number((await searchParams).d) || 30;
  const days = (RANGES as readonly number[]).includes(d) ? d : 30;
  pruneVisits();
  const r = report(days);
  const ga = getSetting("ga_id");
  const n = { v: Number(r.now.v), u: Number(r.now.u), d: Number(r.now.d), s: Number(r.now.s), one: Number(r.now.one) };
  const p = { v: Number(r.prev.v), u: Number(r.prev.u), d: Number(r.prev.d) };
  const bounce = n.s ? Math.round((n.one / n.s) * 100) : 0;
  const maxV = Math.max(1, ...r.series.map(x => x.v));

  return (
    <div className="admin-page">
      <PageHead title="Visitors" help={<>Who comes to the site. <b>Visitors</b> are different people, <b>page views</b> every page they open. <b>Pages going up / down</b> compares with the same number of days before, so you see what is getting popular. <b>Where they come from</b> shows Instagram, Google and so on. Your own team&apos;s visits are not counted.</>} sub={`Who visits the site, what they open and where they come from. ${r.from} to ${r.to}, Pakistan time.`}
        action={<div className="inline-flex rounded-full bg-white ring-1 ring-[#E4DCCB] p-1">
          {RANGES.map(x => <Link key={x} href={`/admin/analytics?d=${x}`} className={`px-4 py-1.5 rounded-full text-sm ${x === days ? "bg-kohl text-white" : "text-ink-soft hover:text-kohl"}`}>{x === 1 ? "Today" : `${x} days`}</Link>)}
        </div>} />

      {!ga && <p className="panel p-4 mb-4 text-[15px]">Google Analytics isn&apos;t connected yet. These numbers come from the site&apos;s own tracking. Add your Measurement ID in <Link href="/admin/settings" className="underline">Settings</Link> to send visits to Google too.</p>}

      <div className="grid grid-cols-2 xl:grid-cols-5 gap-3">
        <Tile label="Visitors" value={nf(n.u)} change={pct(n.u, p.u)} />
        <Tile label="Page views" value={nf(n.v)} change={pct(n.v, p.v)} />
        <Tile label="Time on a page" value={time(n.d)} change={pct(n.d, p.d)} />
        <Tile label="Left after one page" value={`${bounce}%`} />
        <div className="panel p-5">
          <p className="text-sm text-ink-soft flex items-center gap-2"><span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" /></span>On the site now</p>
          <p className="font-display text-[34px] leading-none mt-2">{r.live}</p>
          <p className="text-xs text-ink-soft mt-2 truncate">{r.livePages.map(x => x.path).join(", ") || "Nobody in the last 5 minutes"}</p>
        </div>
      </div>

      <section className="panel p-5 mt-3">
        <div className="flex flex-wrap justify-between items-baseline gap-2"><h2 className="font-semibold">Visits per day</h2>
          <span className="text-sm text-ink-soft"><span className="inline-block w-3 h-3 rounded-sm bg-kohl/80 align-middle mr-1" />page views <span className="inline-block w-3 h-3 rounded-sm bg-gota align-middle ml-3 mr-1" />visitors</span></div>
        <div className="mt-5 h-48 flex items-end gap-[3px]" role="img" aria-label="Visits per day">
          {r.series.map(x => (
            <div key={x.d} className="flex-1 h-full flex items-end relative group">
              <div className="w-full rounded-t-[3px] bg-kohl/80 min-h-[2px] relative" style={{ height: `${(x.v / maxV) * 100}%` }}>
                <div className="absolute bottom-0 inset-x-0 rounded-t-[3px] bg-gota" style={{ height: `${x.v ? (x.u / x.v) * 100 : 0}%` }} />
              </div>
              <span className="pointer-events-none absolute bottom-full mb-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs bg-kohl text-white rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 z-10">{x.d.slice(5)}: {x.u} visitors, {x.v} views</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-ink-soft mt-2"><span>{r.series[0]?.d.slice(5)}</span><span>Today</span></div>
      </section>

      <div className="grid lg:grid-cols-2 gap-3 mt-3">
        <Movers title="Pages going up" sub={`More views than the ${days === 1 ? "day" : `${days} days`} before`} rows={r.up} up />
        <Movers title="Pages going down" sub="Fewer views than before" rows={r.down} />
      </div>

      <section className="panel p-5 mt-3 overflow-x-auto">
        <h2 className="font-semibold mb-3">Every page</h2>
        <table className="w-full text-[14.5px] min-w-[560px]">
          <thead><tr className="text-left text-ink-soft text-[13px]"><th className="font-medium pb-2">Page</th><th className="font-medium pb-2 text-right">Views</th><th className="font-medium pb-2 text-right">Visitors</th><th className="font-medium pb-2 text-right">Time</th><th className="font-medium pb-2 text-right">Change</th></tr></thead>
          <tbody>
            {r.pages.length === 0 && <tr><td colSpan={5} className="py-6 text-ink-soft">No visits yet in this period. New visits show up here within seconds.</td></tr>}
            {r.pages.map(x => { const c = pct(x.v, x.prev); return (
              <tr key={x.path} className="border-t border-[#F1E8DA]">
                <td className="py-2 pr-3"><a href={x.path} target="_blank" className="hover:underline break-all">{x.path}</a></td>
                <td className="py-2 text-right tabular-nums">{nf(x.v)}</td><td className="py-2 text-right tabular-nums">{nf(x.u)}</td>
                <td className="py-2 text-right tabular-nums">{x.d ? time(x.d) : "–"}</td>
                <td className={`py-2 text-right tabular-nums ${c > 0 ? "text-emerald-700" : c < 0 ? "text-anaar" : "text-ink-soft"}`}>{c > 0 ? "▲" : c < 0 ? "▼" : ""} {Math.abs(c)}%</td>
              </tr>); })}
          </tbody>
        </table>
      </section>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3 mt-3">
        <Bars title="Where they come from" rows={r.refs.map(x => ({ k: String(x.k), u: Number(x.u) }))} />
        <Bars title="Countries" rows={r.countries.map(x => ({ k: `${flag(String(x.k))} ${COUNTRY[String(x.k)] ?? x.k}`, u: Number(x.u) }))} />
        <Bars title="First page they land on" rows={r.entries.map(x => ({ k: String(x.k), u: Number(x.v) }))} unit="visits" />
        <Bars title="Devices" rows={r.devices.map(x => ({ k: String(x.k), u: Number(x.u) }))} />
        <Bars title="Browsers" rows={r.browsers.map(x => ({ k: String(x.k), u: Number(x.u) }))} />
        <Bars title="Phones and computers" rows={r.oses.map(x => ({ k: String(x.k), u: Number(x.u) }))} />
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-3 mt-3">
        <section className="panel p-5">
          <h2 className="font-semibold mb-3">What people click</h2>
          {r.clicks.length === 0 ? <p className="text-ink-soft text-[15px]">No clicks recorded yet.</p> : (
            <ul className="grid gap-2 text-[14.5px]">
              {r.clicks.map((x, i) => <li key={i} className="flex justify-between gap-3"><span className="min-w-0 truncate"><b className="font-medium">{String(x.label)}</b> <span className="text-ink-soft">on {String(x.path)}</span></span><span className="tabular-nums shrink-0">{nf(Number(x.c))}</span></li>)}
            </ul>)}
        </section>
        <section className="panel p-5">
          <h2 className="font-semibold mb-1">Busiest hours</h2>
          <p className="text-sm text-ink-soft mb-4">Pakistan time. A good guide for when to post or send offers.</p>
          <Hours rows={r.hours.map(x => ({ h: Number(x.h), v: Number(x.v) }))} />
          {r.campaigns.length > 0 && <><h2 className="font-semibold mt-6 mb-2">Campaigns (UTM links)</h2>
            <ul className="grid gap-1.5 text-[14.5px]">{r.campaigns.map(x => <li key={String(x.k)} className="flex justify-between"><span className="truncate">{String(x.k)}</span><span className="tabular-nums">{nf(Number(x.u))}</span></li>)}</ul></>}
        </section>
      </div>
    </div>
  );
}

function Tile({ label, value, change }: { label: string; value: string; change?: number }) {
  return (
    <div className="panel p-5">
      <p className="text-sm text-ink-soft">{label}</p>
      <p className="font-display text-[34px] leading-none mt-2">{value}</p>
      {change !== undefined && <p className={`text-xs mt-2 ${change > 0 ? "text-emerald-700" : change < 0 ? "text-anaar" : "text-ink-soft"}`}>{change > 0 ? "▲" : change < 0 ? "▼" : "•"} {Math.abs(change)}% vs the period before</p>}
    </div>
  );
}
function Movers({ title, sub, rows, up }: { title: string; sub: string; rows: { path: string; v: number; prev: number; delta: number }[]; up?: boolean }) {
  return (
    <section className="panel p-5">
      <h2 className="font-semibold">{title}</h2><p className="text-sm text-ink-soft mb-3">{sub}</p>
      {rows.length === 0 ? <p className="text-ink-soft text-[15px]">Nothing to show yet.</p> : (
        <ul className="grid gap-2 text-[14.5px]">
          {rows.map(x => <li key={x.path} className="flex justify-between gap-3"><span className="truncate">{x.path}</span>
            <span className={`tabular-nums shrink-0 ${up ? "text-emerald-700" : "text-anaar"}`}>{up ? "▲" : "▼"} {Math.abs(x.delta)} <span className="text-ink-soft">({x.prev} → {x.v})</span></span></li>)}
        </ul>)}
    </section>
  );
}
function Bars({ title, rows, unit = "visitors" }: { title: string; rows: { k: string; u: number }[]; unit?: string }) {
  const max = Math.max(1, ...rows.map(r => r.u));
  return (
    <section className="panel p-5">
      <h2 className="font-semibold mb-3">{title}</h2>
      {rows.length === 0 ? <p className="text-ink-soft text-[15px]">No data yet.</p> : (
        <ul className="grid gap-2">
          {rows.map(r => <li key={r.k} className="relative rounded-md overflow-hidden text-[14px]" title={`${r.u} ${unit}`}>
            <div className="absolute inset-y-0 left-0 bg-gota/35" style={{ width: `${(r.u / max) * 100}%` }} />
            <div className="relative flex justify-between gap-2 px-2.5 py-1.5"><span className="truncate">{r.k}</span><span className="tabular-nums">{nf(r.u)}</span></div>
          </li>)}
        </ul>)}
    </section>
  );
}
function Hours({ rows }: { rows: { h: number; v: number }[] }) {
  const m = new Map(rows.map(r => [r.h, r.v])), max = Math.max(1, ...rows.map(r => r.v));
  return (
    <div>
      <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
        {Array.from({ length: 24 }, (_, h) => { const v = m.get(h) ?? 0; return (
          <div key={h} title={`${h}:00: ${v} views`} className="h-8 rounded" style={{ background: `rgba(30,42,28,${0.06 + 0.84 * (v / max)})` }} />); })}
      </div>
      <div className="flex justify-between text-xs text-ink-soft mt-1.5"><span>12 am</span><span>6 am</span><span>12 pm</span><span>6 pm</span><span>11 pm</span></div>
    </div>
  );
}
