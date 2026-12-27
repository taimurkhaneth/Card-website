import Link from "next/link";
import { requireStaff } from "@/lib/auth";
import { funnel, journeys, SIDE_EVENTS, STEPS } from "@/lib/analytics";
import { listTemplates } from "@/lib/repo";
import { PageHead, SectionHead } from "@/components/admin/PageHead";

export const dynamic = "force-dynamic";
const RANGES = [1, 7, 30, 90];
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const time = (t: number) => new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const secs = (s: number) => (s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`);

export default async function Funnel({ searchParams }: { searchParams: Promise<{ d?: string; src?: string; only?: string }> }) {
  await requireStaff("analytics");
  const q = await searchParams;
  const days = RANGES.includes(Number(q.d)) ? Number(q.d) : 30;
  const src = q.src || "";
  const f = funnel(days, src || undefined);
  const js = journeys(40, src || undefined, q.only ? Number(q.only) : undefined);
  const names = new Map(listTemplates().map(t => [t.slug, t.name]));
  const link = (p: Record<string, string>) => `/admin/funnel?${new URLSearchParams({ d: String(days), src, ...(q.only ? { only: q.only } : {}), ...p }).toString()}`;
  const top = Math.max(1, f.steps[0].n);
  return (
    <div className="admin-page">
      <PageHead title="Customer journey" sub="How visitors move from arriving to paying, where they stop, and what each one did."
        help={<>Each visit is followed step by step: <b>arrived</b> → <b>opened a design</b> → <b>pressed Order</b> → <b>left their details</b> → <b>sent the receipt on WhatsApp</b> → <b>payment confirmed</b> (when you mark an order Paid). The bars show how many people reached each step and how many stopped before the next one. Filter by source to compare Meta ads with Instagram, Google or WhatsApp. <b>Where people leave</b> lists the last page of visits that didn&apos;t order: if one page keeps showing up, that page needs work. <b>Recent visits</b> replays exactly what each visitor did.</>}
        action={<div className="inline-flex rounded-full bg-white ring-1 ring-[#E4DCCB] p-1">{RANGES.map(x => <Link key={x} href={link({ d: String(x) })} className={`px-4 py-1.5 rounded-full text-sm ${x === days ? "bg-kohl text-white" : "text-ink-soft"}`}>{x === 1 ? "Today" : `${x} days`}</Link>)}</div>} />

      <div className="flex flex-wrap gap-2 mb-4">
        <Link href={link({ src: "" })} className={`px-3.5 py-1.5 rounded-full text-sm ${!src ? "bg-kohl text-white" : "bg-white ring-1 ring-[#E4DCCB]"}`}>All sources</Link>
        {f.sources.map(s => <Link key={s} href={link({ src: s })} className={`px-3.5 py-1.5 rounded-full text-sm ${src === s ? "bg-kohl text-white" : "bg-white ring-1 ring-[#E4DCCB]"}`}>{s}</Link>)}
      </div>

      <div className="grid xl:grid-cols-[1.3fr_1fr] gap-4">
        <section className="panel p-5">
          <SectionHead title="From arriving to paying" sub={`${f.total} visits${src ? ` from ${src}` : ""} in this period`} />
          <ol className="grid gap-3">
            {f.steps.map((s, i) => {
              const next = f.steps[i + 1];
              return (
                <li key={s.key}>
                  <div className="flex justify-between text-[14.5px] mb-1"><span className="font-medium">{i + 1}. {s.label}</span><span className="tabular-nums">{s.n} <span className="text-ink-soft">({pct(s.n, top)}%)</span></span></div>
                  <div className="h-7 rounded-lg bg-[#F1EADC] overflow-hidden"><div className="h-full rounded-lg bg-gradient-to-r from-kohl to-[#5F6E58]" style={{ width: `${Math.max(1.5, pct(s.n, top))}%` }} /></div>
                  {next && s.n - next.n > 0 && <p className="text-xs text-anaar mt-1">{s.n - next.n} stopped here ({100 - pct(next.n, s.n)}% of those who got this far)</p>}
                </li>
              );
            })}
          </ol>
        </section>

        <div className="grid gap-4 content-start">
          <section className="panel p-5">
            <SectionHead title="Where people leave" sub="Last page of visits that didn't leave their details" />
            {f.exits.length === 0 ? <p className="text-ink-soft text-[15px]">No data yet.</p> : (
              <ul className="grid gap-1.5 text-[14px]">{f.exits.map(e => <li key={e.k} className="flex justify-between gap-3"><span className="truncate">{e.k}</span><span className="tabular-nums shrink-0">{e.n}</span></li>)}</ul>)}
          </section>
          <section className="panel p-5">
            <SectionHead title="Other actions" />
            <ul className="grid gap-1.5 text-[14px]">
              {Object.entries(SIDE_EVENTS).map(([k, l]) => <li key={k} className="flex justify-between gap-3"><span>{l}</span><span className="tabular-nums">{f.side.find(x => x.name === k)?.n ?? 0}</span></li>)}
            </ul>
          </section>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-4 mt-4">
        <section className="panel p-5 overflow-x-auto">
          <SectionHead title="Results by source" sub="Which ads and places bring people who actually order" help={<>Each row is one source. Compare how many visits it brings with how many reach Order, details and receipt. A source with lots of visits but no orders may be bringing the wrong people, or landing them on the wrong page.</>} />
          <table className="w-full text-[14px] min-w-[560px]">
            <thead><tr className="text-left text-ink-soft text-[12.5px]"><th className="font-medium pb-2">Source</th><th className="font-medium pb-2 text-right">Visits</th><th className="font-medium pb-2 text-right">Design</th><th className="font-medium pb-2 text-right">Order</th><th className="font-medium pb-2 text-right">Details</th><th className="font-medium pb-2 text-right">Receipt</th><th className="font-medium pb-2 text-right">Paid</th></tr></thead>
            <tbody>{f.bySource.map(r => (
              <tr key={r.source} className="border-t border-[#F1E8DA]"><td className="py-1.5 pr-2"><Link href={link({ src: r.source })} className="hover:underline">{r.source}</Link></td>
                {[r.n, r.designs, r.orders, r.details, r.receipts, r.paid].map((v, i) => <td key={i} className="py-1.5 text-right tabular-nums">{v}{i > 0 && r.n ? <span className="text-ink-soft text-xs"> {pct(v, r.n)}%</span> : null}</td>)}</tr>))}</tbody>
          </table>
        </section>
        <section className="panel p-5">
          <SectionHead title="Designs people open" sub="And how many of them pressed Order" />
          {f.designs.length === 0 ? <p className="text-ink-soft text-[15px]">No data yet.</p> : (
            <ul className="grid gap-2 text-[14px]">{f.designs.map(d => (
              <li key={d.k} className="relative rounded-md overflow-hidden"><div className="absolute inset-y-0 left-0 bg-gota/30" style={{ width: `${pct(d.n, f.designs[0].n)}%` }} />
                <div className="relative flex justify-between gap-2 px-2.5 py-1.5"><span className="truncate">{names.get(d.k) ?? d.k}</span><span className="tabular-nums shrink-0">{d.n} opened · {d.ordered} ordered</span></div></li>))}</ul>)}
        </section>
      </div>

      <section className="panel p-5 mt-4">
        <SectionHead title="Recent visits, step by step" sub="Each visit's pages and actions in order, and where it ended"
          action={<div className="flex flex-wrap gap-1.5 text-sm">{[["", "All"], ["2", "Pressed Order"], ["3", "Left details"], ["4", "Sent receipt"]].map(([k, l]) => <Link key={k} href={link({ only: k })} className={`px-3 py-1 rounded-full ${String(q.only ?? "") === k ? "bg-kohl text-white" : "bg-[#F1EADC]"}`}>{l}</Link>)}</div>} />
        {js.length === 0 ? <p className="text-ink-soft text-[15px]">No visits yet.</p> : (
          <ul className="grid gap-3">
            {js.map(j => (
              <li key={j.sid} className="rounded-xl ring-1 ring-[#EDE5D6] p-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px]">
                  <b>{j.source}</b>{j.campaign && <span className="text-ink-soft">“{j.campaign}”</span>}<span className="text-ink-soft">{j.device} · {j.country} · {time(j.first_ts)}</span>
                  <span className={`ml-auto rounded-full px-2.5 py-0.5 text-xs ${j.stage >= 4 ? "bg-emerald-100 text-emerald-800" : j.stage >= 2 ? "bg-gota/40" : "bg-[#F1EADC]"}`}>Reached: {STEPS[j.stage].label}</span>
                </div>
                <ol className="mt-2 flex flex-wrap items-center gap-1.5 text-[12.5px]">
                  {j.steps.map((s, i) => (
                    <li key={i} className={`rounded-md px-2 py-1 ${s.kind === "event" ? "bg-kohl text-white" : "bg-[#F6F2EA]"}`}>{s.kind === "page" ? s.text : `★ ${s.text}`}{s.kind === "page" && s.dur ? <span className="text-ink-soft"> {secs(s.dur)}</span> : null}</li>
                  ))}
                  <li className="text-ink-soft">→ left</li>
                </ol>
              </li>
            ))}
          </ul>)}
      </section>
    </div>
  );
}
