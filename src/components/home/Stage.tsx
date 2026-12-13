"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { Cover } from "./Cover";

export type StageItem = { name: string; urdu: string; href: string; o: OccasionKey; t: TemplateRow };

/* The first view: an index of occasions on chalk, and a lapis field where the
   chosen occasion's invitation appears. It turns through them on its own until
   the visitor points at one. */
export function Stage({ items }: { items: StageItem[] }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setI(n => (n + 1) % items.length), 3200);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [held, items.length]);

  const cur = items[i];
  return (
    <section className="relative">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:grid-rows-[auto_1fr] min-h-[calc(100svh-72px)]">
        {/* Words */}
        <div className="px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14 pt-12 lg:pt-20 pb-10 lg:pb-0 lg:col-start-1 lg:row-start-1">
          <p className="nr-urdu text-[#B8893A] text-[22px] leading-[2]" lang="ur" dir="rtl" style={{ textAlign: "left" }}>ہر خوشی کا اپنا رنگ</p>
          <h1 className="nr-serif text-[50px] sm:text-[68px] xl:text-[80px] leading-[.98] mt-2 max-w-[11ch]">
            Every gathering has its own <em>world.</em>
          </h1>
          <p className="mt-6 text-[17.5px] text-[#575E7E] max-w-[40ch]">
            Choose the occasion. We bring the art, the wording and a personal link for every family you invite.
          </p>
        </div>

        {/* The index */}
        <div className="px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-14 pt-10 pb-14 lg:col-start-1 lg:row-start-2 flex flex-col order-3 lg:order-none">
          <nav aria-label="Occasions" className="nr-index lg:mt-auto grid sm:grid-cols-2 gap-x-10 border-t border-[#CFCBC0]"
            onMouseLeave={() => setHeld(false)}>
            {items.map((it, n) => (
              <Link key={it.name} href={it.href} aria-current={n === i ? "true" : undefined}
                onMouseEnter={() => { setHeld(true); setI(n); }} onFocus={() => { setHeld(true); setI(n); }}
                className={`flex items-center gap-3 py-3 border-b border-[#CFCBC0] transition-colors ${n === i ? "text-[#1F2B5C]" : "text-[#575E7E] hover:text-[#1F2B5C]"}`}>
                <span className="nr-dot shrink-0" />
                <span className="nr-serif text-[22px] leading-none">{it.name}</span>
                <span className="nr-urdu text-[14px] ml-auto leading-none text-[#B8893A]" lang="ur">{it.urdu}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: the lapis field */}
        <div className="nr-girih relative overflow-hidden min-h-[560px] lg:min-h-0 lg:col-start-2 lg:row-start-1 lg:row-span-2 order-2 lg:order-none flex flex-col items-center justify-center px-6 py-14">
          <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 45%, rgba(44,58,115,.0) 0%, rgba(20,27,61,.55) 100%)" }} />
          <div className="relative w-[min(330px,72vw)]">
            <div className="nr-phone">
              <div className="nr-screen" style={{ aspectRatio: "390 / 760" }}>
                {items.map((it, n) => (
                  <div key={it.name} className={`nr-frame ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}>
                    <Cover t={it.t} o={it.o} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative mt-8 text-center text-[#F3F2EE]">
            <p className="text-[14px] text-[#F3F2EE]/65">{cur.name} invitation, in the {cur.t.name} design</p>
            <div className="mt-3 flex justify-center gap-6 text-[15px]">
              <Link href={`/demo/${cur.t.slug}?o=${cur.o}`} className="nr-link">Open it live</Link>
              <Link href={`/designs/${cur.t.slug}?o=${cur.o}`} className="nr-link">Try it with your names</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
