"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { Cover } from "./Cover";
import { CornerBouquet } from "./Botanical";

export type StageItem = { name: string; urdu: string; href: string; o: OccasionKey; t: TemplateRow };

/* Hero on a plum-to-lavender ground with florals entering from the corners.
   The frosted panel below holds the occasions; choosing one changes the phone. */
export function Hero({ items }: { items: StageItem[] }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI(n => (n + 1) % items.length), 3400);
    return () => clearInterval(id);
  }, [held, items.length]);
  const cur = items[i];

  return (
    <>
      <section className="nr-hero relative overflow-hidden text-[#F8F5EF]">
        <div aria-hidden className="nr-glow absolute right-[-10%] top-[-20%] w-[70%] h-[110%] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(232,212,168,.35), rgba(232,212,168,0))" }} />
        <div aria-hidden className="nr-glow absolute left-[-15%] bottom-[-30%] w-[60%] h-[90%] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(199,178,205,.35), rgba(199,178,205,0))", animationDelay: "-8s" }} />
        <CornerBouquet className="nr-sway pointer-events-none absolute -left-6 -top-4 w-[230px] sm:w-[340px] opacity-95" />
        <CornerBouquet className="pointer-events-none absolute -right-6 -bottom-2 w-[260px] sm:w-[380px] opacity-90 rotate-180" />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 pt-28 sm:pt-32 lg:pt-28 pb-44 lg:pb-48 grid lg:grid-cols-[1.05fr_.95fr] gap-14 items-center">
          <div style={{ animation: "rise 1s cubic-bezier(.2,.7,.2,1) both" }}>
            <p className="nr-script text-[#E8D4A8] text-[44px] sm:text-[54px] leading-none">Noor-e-Rasm</p>
            <h1 className="nr-serif text-[48px] sm:text-[66px] xl:text-[78px] leading-[1] mt-4 max-w-[12ch]">
              Every gathering has its own <em className="text-[#E8D4A8]">world</em>
            </h1>
            <p className="mt-6 text-[17.5px] text-[#F8F5EF]/80 max-w-[42ch]">
              Invitations for weddings, Milad, Aqiqah, birthdays and every reason a family comes together. Opened on any phone, with a personal link for each guest.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/designs" className="nr-btn nr-btn-champ">Begin an invitation</Link>
              <a href="#live" className="nr-btn nr-btn-ghost">Open a live invitation</a>
            </div>
          </div>

          <div className="relative justify-self-center w-[min(320px,74vw)]" style={{ animation: "rise 1.2s .15s cubic-bezier(.2,.7,.2,1) both" }}>
            <div className="nr-phone">
              <div className="nr-screen" style={{ aspectRatio: "390 / 760" }}>
                {items.map((it, n) => (
                  <div key={it.name} className={`nr-frame ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}><Cover t={it.t} o={it.o} /></div>
                ))}
              </div>
            </div>
            <p className="text-center mt-5 text-[14px] text-[#F8F5EF]/75">{cur.name}, in the {cur.t.name} design</p>
          </div>
        </div>
      </section>

      {/* Frosted panel over the hero's lower edge */}
      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-8 -mt-32">
        <div className="nr-glass rounded-[26px] p-6 sm:p-9 grid lg:grid-cols-[.8fr_1.2fr] gap-8 lg:gap-12">
          <div>
            <p className="nr-urdu text-[#A88A52] text-[24px] leading-[2]" lang="ur" dir="rtl" style={{ textAlign: "left" }}>خوش آمدید</p>
            <p className="nr-serif text-[30px] leading-[1.1] mt-1">Choose your occasion</p>
            <p className="text-[#6C5876] mt-3 leading-relaxed">Every design works for every occasion. Pick one to see its wording, then try it with your own names before you pay.</p>
          </div>
          <div className="flex flex-wrap gap-2 content-start" onMouseLeave={() => setHeld(false)}>
            {items.map((it, n) => (
              <Link key={it.name} href={it.href}
                onMouseEnter={() => { setHeld(true); setI(n); }} onFocus={() => { setHeld(true); setI(n); }}
                className={`inline-flex items-center gap-2.5 rounded-full px-4 py-2 border transition-colors ${n === i ? "bg-[#35213F] text-[#F8F5EF] border-[#35213F]" : "bg-white/55 border-[#E8D4A8] hover:border-[#80658C]"}`}>
                <span className="text-[15px]">{it.name}</span>
                <span className={`nr-urdu text-[12.5px] leading-none ${n === i ? "text-[#E8D4A8]" : "text-[#A88A52]"}`} lang="ur">{it.urdu}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
