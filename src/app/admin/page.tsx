import { requireStaff } from "@/lib/auth";
import Link from "next/link";
import { listOrders, revenueByDay, signupsByDay, stats, topTemplates } from "@/lib/repo";
import { money } from "@/lib/format";
import { PageHead } from "@/components/admin/PageHead";

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  await requireStaff();
  const denied = (await searchParams).denied;
  const s = stats();
  const rev = revenueByDay(30);
  const sign = signupsByDay(30);
  const pending = listOrders("pending").slice(0, 6);
  const top = topTemplates();
  const maxRev = Math.max(1, ...rev.map(r => r.c));
  const maxSign = Math.max(1, ...sign.map(r => r.c));

  return (
    <div className="admin-page">
      <PageHead title="Overview" help={<>Your daily summary. <b>Revenue</b> counts payments you have confirmed. <b>Payments to check</b> are customers who say they paid and are waiting for you: open Payments and confirm or reject them. <b>Live cards</b> are cards guests can open now. The chart shows confirmed money per day.</>} sub="How the business is doing today." />
      {denied && <p className="panel p-4 mb-4 text-[15px] ring-2 ring-anaar/40">Your role doesn&apos;t include that page. Ask the owner if you need it.</p>}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <Tile label="Revenue, last 30 days" value={money(s.revenue30Pkr, "PKR")} note={`${money(s.revenuePkr, "PKR")} all time${s.revenueUsd ? `, plus ${money(s.revenueUsd, "USD")}` : ""}`} />
        <Tile label="Payments to check" value={String(s.pending)} note={s.pending ? "Waiting for you" : "All clear"} href="/admin/orders" warn={s.pending > 0} />
        <Tile label="Live cards" value={String(s.live)} note={`${s.invitations} ${s.invitations === 1 ? "card" : "cards"} made in total`} />
        <Tile label="Customers" value={String(s.users)} note={`${s.guests} guests, ${s.rsvps} replies, ${s.views} card opens`} />
      </div>

      <div className="grid xl:grid-cols-[1.4fr_1fr] gap-4 mt-4">
        <section className="panel p-5">
          <div className="flex justify-between items-baseline">
            <h2 className="font-semibold">Confirmed payments, last 30 days</h2>
            <span className="text-sm text-ink-soft">Rupees per day</span>
          </div>
          <div className="mt-5 h-40 flex items-end gap-[3px]" role="img" aria-label="Daily revenue bar chart">
            {rev.map(r => (
              <div key={r.d} className="flex-1 group relative h-full flex items-end">
                <div className="w-full rounded-t-[3px] bg-anaar/85 group-hover:bg-anaar min-h-[2px]" style={{ height: `${(r.c / maxRev) * 100}%` }} />
                <span className="pointer-events-none absolute bottom-full mb-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs bg-kohl text-white rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100">{r.d.slice(5)}: {money(r.c, "PKR")}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-ink-soft mt-2"><span>{rev[0]?.d.slice(5)}</span><span>Today</span></div>
          <h3 className="font-semibold mt-8">New customers</h3>
          <div className="mt-3 h-16 flex items-end gap-[3px]" role="img" aria-label="Daily signups bar chart">
            {sign.map(r => <div key={r.d} title={`${r.d}: ${r.c}`} className="flex-1 rounded-t-[2px] bg-kohl/70 min-h-[2px]" style={{ height: `${(r.c / maxSign) * 100}%` }} />)}
          </div>
        </section>

        <section className="panel p-5">
          <div className="flex justify-between items-baseline mb-3">
            <h2 className="font-semibold">Waiting for confirmation</h2>
            <Link href="/admin/orders" className="text-sm text-anaar">All payments</Link>
          </div>
          {pending.length === 0 ? <p className="text-ink-soft text-[15px]">Nothing to check right now.</p> : (
            <ul className="divide-y divide-[#F3E6E0]">
              {pending.map(o => (
                <li key={o.id} className="py-3 flex justify-between gap-3 text-[15px]">
                  <div className="min-w-0">
                    <p className="font-medium truncate">{o.user_name}</p>
                    <p className="text-sm text-ink-soft truncate">{o.invitation_title}, {o.method}</p>
                  </div>
                  <p className="font-semibold shrink-0">{money(o.amount, o.currency)}</p>
                </li>
              ))}
            </ul>
          )}
          <h2 className="font-semibold mt-8 mb-3">Best selling designs</h2>
          <ul className="grid gap-2 text-[15px]">
            {top.map(t => (
              <li key={t.slug} className="flex justify-between"><span>{t.name}</span><span className="text-ink-soft">{t.paid} paid, {t.c} started</span></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function Tile({ label, value, note, href, warn }: { label: string; value: string; note: string; href?: string; warn?: boolean }) {
  const body = (
    <div className={`panel p-5 h-full ${warn ? "ring-2 ring-anaar/50" : ""}`}>
      <p className="text-sm text-ink-soft">{label}</p>
      <p className="font-display text-[34px] leading-none mt-2">{value}</p>
      <p className="text-sm text-ink-soft mt-2">{note}</p>
    </div>
  );
  return href ? <Link href={href} className="block">{body}</Link> : body;
}
