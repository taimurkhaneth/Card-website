"use client";

import { useState } from "react";
import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { Cover } from "./Cover";
import { CornerBouquet } from "./Botanical";

export type Fn = { name: string; urdu: string; line: string; href: string; o: OccasionKey; t: TemplateRow };

/* Wedding functions as a list; the framed invitation beside it follows the one you point at. */
export function WeddingAlbum({ fns }: { fns: Fn[] }) {
  const [i, setI] = useState(0);
  const cur = fns[i];
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] gap-14 lg:gap-24 items-center">
      <ul className="order-2 lg:order-1">
        {fns.map((f, n) => (
          <li key={f.name}>
            <Link href={f.href} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}
              className={`group grid grid-cols-[1fr_auto] gap-x-6 items-baseline py-5 border-b border-[#E2D7CB] transition-colors ${n === i ? "text-[#35213F]" : "text-[#6C5876]"}`}>
              <span className="nr-serif text-[30px] sm:text-[38px] leading-none transition-transform duration-500 group-hover:translate-x-2">{f.name}</span>
              <span className="nr-urdu text-[18px] text-[#A88A52] leading-none" lang="ur">{f.urdu}</span>
              <span className={`col-span-2 text-[15px] overflow-hidden transition-all duration-500 ${n === i ? "max-h-20 mt-2 opacity-100" : "max-h-0 opacity-0"}`}>{f.line}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="order-1 lg:order-2 relative mx-auto w-full max-w-[360px] lg:max-w-none">
        <CornerBouquet className="pointer-events-none absolute -left-6 sm:-left-16 -top-10 sm:-top-14 w-[150px] sm:w-[190px] z-10" />
        <CornerBouquet className="pointer-events-none absolute -right-6 sm:-right-16 -bottom-10 sm:-bottom-14 w-[140px] sm:w-[170px] z-10 rotate-180" />
        <div className="nr-bframe">
          <div className="relative" style={{ aspectRatio: "390 / 700" }}>
            {fns.map((f, n) => (
              <div key={f.name} className={`nr-frame ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}><Cover t={f.t} o={f.o} height={700} /></div>
            ))}
          </div>
        </div>
        <div className="mt-7 flex justify-center gap-6 text-[15px]">
          <Link href={`/demo/${cur.t.slug}?o=${cur.o}`} className="nr-link">Open it live</Link>
          <Link href={`/designs/${cur.t.slug}?o=${cur.o}`} className="nr-link">Try it with your names</Link>
        </div>
      </div>
    </div>
  );
}
