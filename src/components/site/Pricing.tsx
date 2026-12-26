"use client";
import { useState } from "react";
import Link from "next/link";
import { money } from "@/lib/format";
import { PLANS } from "@/lib/plans";

type Props = { fromPkr: number; fromUsd: number; guestPkr: number; guestUsd: number; setupPkr: number; setupUsd: number; customPkr: number; customUsd: number };

/** Our main products at a glance: price in Pakistan and abroad, and how long each takes. */
const PRODUCTS: { name: string; pkr: string; usd: string; days: string; what: string }[] = [
  ...PLANS.map(p => ({ name: p.name, pkr: `Rs ${p.pkr.toLocaleString("en-PK")}`, usd: `$${p.usd}`, days: p.days, what: p.short })),
  { name: "Made for you", pkr: "Price on request", usd: "Price on request", days: "3 to 4 days", what: "A new idea and new artwork made only for you, with previews of our progress along the way" },
];
const STEPS: [string, string, string][] = [
  ["Choose", "Pick a card or a Dawatnama, or tell us your own idea.", "Day 0"],
  ["Confirm", "We confirm on WhatsApp and you pay a 50% advance.", "Same day"],
  ["Send your details", "Fill one short form and send your guest list in our Excel template.", "Day 0 to 1"],
  ["Preview", "We send you a private preview link. A custom Dawatnama gets progress previews along the way.", "Within the delivery time"],
  ["Changes", "Two rounds of changes are included.", "Same or next day"],
  ["Go live", "After the remaining 50%, every family gets its own private link and a ready WhatsApp message.", "Same day"],
  ["Replies", "Watch replies arrive on your private replies page, and download them as Excel.", "Until your event"],
  ["After the event", "Your Dawatnama stays online for 3 months.", ""],
];

export function Pricing(p: Props) {
  const [cur, setCur] = useState<"PKR" | "USD">("PKR");
  const v = (pkr: number, usd: number) => money(cur === "PKR" ? pkr : usd, cur);
  const tiers = PLANS.map(pl => ({
    name: pl.name, price: v(pl.pkr, pl.usd), note: `Ready in ${pl.days}`, points: pl.points,
    cta: pl.key === "still" || pl.key === "animated" ? "See the cards" : "See the Dawatnamas", href: pl.href, strong: pl.key === "guests",
  }));
  return (
    <div>
      <div className="flex justify-center mb-10">
        <div className="inline-flex p-1 rounded-full bg-white ring-1 ring-[#E2D8C2]" role="radiogroup" aria-label="Currency">
          {(["PKR", "USD"] as const).map(c => (
            <button key={c} type="button" role="radio" aria-checked={cur === c} onClick={() => setCur(c)}
              className={`px-5 py-2 rounded-full text-[15px] font-medium transition ${cur === c ? "bg-kohl text-white" : "text-ink-soft"}`}>
              {c === "PKR" ? "Pakistan (Rs)" : "Abroad ($)"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {tiers.map(t => (
          <div key={t.name} className={`relative rounded-[22px] p-7 flex flex-col ${t.strong ? "bg-kohl text-paper shadow-[0_40px_80px_-40px_rgba(84,38,63,.8)]" : "bg-white ring-1 ring-[#E2D8C2]"}`}>
            {t.strong && <span className="absolute -top-3 left-7 bg-gota text-kohl text-[13px] font-semibold px-3 py-1 rounded-full">Everything included</span>}
            <p className="font-display text-[26px] leading-tight">{t.name}</p>
            <p className={`mt-3 text-2xl font-semibold ${t.strong ? "text-white" : ""}`}>{t.price}</p>
            <p className={`text-sm mt-1 ${t.strong ? "text-paper/60" : "text-ink-soft"}`}>{t.note}</p>
            <ul className="mt-6 grid content-start gap-3 text-[15px] flex-1">
              {t.points.map(pt => (
                <li key={pt} className="flex gap-3">
                  <svg viewBox="0 0 16 16" className={`w-4 h-4 mt-[3px] shrink-0 text-gota`} aria-hidden><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link href={t.href} className={`btn mt-8 ${t.strong ? "btn-primary" : "btn-ghost"}`}>{t.cta}</Link>
          </div>
        ))}
      </div>
      <p className="text-center text-ink-soft mt-10 text-[15px]">
        Want something drawn only for you? <Link href="/contact" className="underline">Ask for a made-for-you design</Link>. One payment, no subscription.
      </p>

      <section className="mt-24" aria-labelledby="glance">
        <h2 id="glance" className="font-display text-4xl text-center">Prices and delivery at a glance</h2>
        <p className="text-ink-soft text-center mt-3 max-w-[60ch] mx-auto">One price, paid in two halves: 50% to start and 50% before your invitation goes live.</p>
        <div className="mt-10 overflow-x-auto rounded-[22px] bg-white ring-1 ring-[#E2D8C2]">
          <table className="w-full text-[15px] min-w-[720px]">
            <thead>
              <tr className="text-left text-sm text-ink-soft border-b border-[#E2D8C2]">
                <th className="font-medium p-5">What you get</th><th className="font-medium">Price</th><th className="font-medium pr-5">Ready in</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map(x => (
                <tr key={x.name} className="border-b border-[#F1E8DA] last:border-0 align-top">
                  <td className="p-5"><p className="font-semibold text-[17px]">{x.name}</p><p className="text-ink-soft text-[14px] mt-1 max-w-[56ch]">{x.what}</p></td>
                  <td className="py-5 font-semibold whitespace-nowrap">{cur === "PKR" ? x.pkr : x.usd}</td>
                  <td className="py-5 pr-5 whitespace-nowrap">{x.days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-soft text-center mt-4 text-[14px]">The final price depends on the design and what you need. We confirm it with you before we start.</p>
      </section>

      <section className="mt-24" aria-labelledby="steps">
        <h2 id="steps" className="font-display text-4xl text-center">How we deliver your invitation</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d, w], i) => (
            <li key={t} className="rounded-[20px] bg-white ring-1 ring-[#E2D8C2] p-6">
              <p className="text-sm text-ink-soft">Step {i + 1}{w && ` · ${w}`}</p>
              <p className="font-display text-[24px] leading-tight mt-1">{t}</p>
              <p className="text-[15px] mt-2">{d}</p>
            </li>
          ))}
        </ol>
        <div className="text-center mt-10"><Link href="/contact" className="btn btn-primary">Start your order</Link></div>
      </section>
    </div>
  );
}
