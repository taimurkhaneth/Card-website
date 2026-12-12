"use client";
import { useState } from "react";
import Link from "next/link";
import { money } from "@/lib/format";

type Props = { fromPkr: number; fromUsd: number; guestPkr: number; guestUsd: number; setupPkr: number; setupUsd: number; customPkr: number; customUsd: number };

export function Pricing(p: Props) {
  const [cur, setCur] = useState<"PKR" | "USD">("PKR");
  const v = (pkr: number, usd: number) => money(cur === "PKR" ? pkr : usd, cur);
  const tiers = [
    {
      name: "Invitation", price: `from ${v(p.fromPkr, p.fromUsd)}`, note: "Price depends on the design",
      points: ["Every function on one card, plus a link for each", "Directions, calendar and countdown", "RSVP form with replies in your dashboard", "English and Urdu wording", "Your own music", "Edit any time, links update themselves"],
      cta: "Choose a design", href: "/designs", strong: false,
    },
    {
      name: "Invitation + Guest list", price: `design + ${v(p.guestPkr, p.guestUsd)}`, note: "Upgrade later and pay only the difference",
      points: ["Everything in Invitation", "A personal link for every guest or family", "Choose which functions each guest sees", "Seats held per family, shown on their card", "Live headcount per function", "See who has opened their card", "Send each link on WhatsApp in one tap"],
      cta: "Choose a design", href: "/designs", strong: true,
    },
    {
      name: "Made for you", price: `from ${v(p.customPkr, p.customUsd)}`, note: "A design drawn from scratch",
      points: ["A card designed around your wedding colours", "Your own wording, monogram and photos", "Set up by us, including your guest list", "Two rounds of changes", "Ready in 3 to 5 days"],
      cta: "Talk to us", href: "/contact", strong: false,
    },
  ];
  return (
    <div>
      <div className="flex justify-center mb-10">
        <div className="inline-flex p-1 rounded-full bg-white ring-1 ring-[#EADDE0]" role="radiogroup" aria-label="Currency">
          {(["PKR", "USD"] as const).map(c => (
            <button key={c} type="button" role="radio" aria-checked={cur === c} onClick={() => setCur(c)}
              className={`px-5 py-2 rounded-full text-[15px] font-medium transition ${cur === c ? "bg-kohl text-white" : "text-ink-soft"}`}>
              {c === "PKR" ? "Pakistan (Rs)" : "Abroad ($)"}
            </button>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-5 items-stretch">
        {tiers.map(t => (
          <div key={t.name} className={`relative rounded-[22px] p-7 flex flex-col ${t.strong ? "bg-kohl text-paper lg:-my-4 lg:py-11 shadow-[0_40px_80px_-40px_rgba(30,27,58,.8)]" : "bg-white ring-1 ring-[#EADDE0]"}`}>
            {t.strong && <span className="absolute -top-3 left-7 bg-gota text-kohl text-[13px] font-semibold px-3 py-1 rounded-full">Most families pick this</span>}
            <p className="font-display text-[26px] leading-tight">{t.name}</p>
            <p className={`mt-3 text-2xl font-semibold ${t.strong ? "text-white" : ""}`}>{t.price}</p>
            <p className={`text-sm mt-1 ${t.strong ? "text-paper/60" : "text-ink-soft"}`}>{t.note}</p>
            <ul className="mt-6 grid gap-3 text-[15px] flex-1">
              {t.points.map(pt => (
                <li key={pt} className="flex gap-3">
                  <svg viewBox="0 0 16 16" className={`w-4 h-4 mt-[3px] shrink-0 ${t.strong ? "text-gota" : "text-mehndi"}`} aria-hidden><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link href={t.href} className={`btn mt-8 ${t.strong ? "btn-primary" : "btn-ghost"}`}>{t.cta}</Link>
          </div>
        ))}
      </div>
      <p className="text-center text-ink-soft mt-10 text-[15px]">
        Want us to fill in your card for you? Add set-up for {v(p.setupPkr, p.setupUsd)} at checkout. One payment, no subscription.
      </p>
    </div>
  );
}
