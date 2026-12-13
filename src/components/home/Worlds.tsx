"use client";

import { useState } from "react";
import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { Cover } from "./Cover";

export type World = { name: string; urdu: string; line: string; count: number; t: TemplateRow; o: OccasionKey; href: string };

/* Art styles as strips standing side by side; one opens at a time. */
export function Worlds({ worlds }: { worlds: World[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="nr-worlds">
      {worlds.map((w, n) => {
        const p = w.t.palette;
        const isOpen = n === open;
        return (
          <div key={w.name} className={`nr-world ${isOpen ? "is-open" : ""}`} style={{ background: p.bg, color: p.ink }}
            onMouseEnter={() => setOpen(n)} onClick={() => setOpen(n)}>
            <button type="button" className="nr-world-spine w-full" onFocus={() => setOpen(n)} aria-expanded={isOpen} aria-label={`${w.name} style`}>
              <span className="nr-urdu text-[17px] leading-none" style={{ color: p.gold }} lang="ur">{w.urdu}</span>
              <span className="nr-vert nr-serif text-[26px] leading-none whitespace-nowrap">{w.name}</span>
            </button>
            <div className="nr-world-body">
              <div className="rounded-[4px] overflow-hidden shadow-[0_30px_50px_-30px_rgba(0,0,0,.6)]" style={{ boxShadow: `0 0 0 1px ${p.gold}66, 0 30px 50px -30px rgba(0,0,0,.6)` }}>
                {isOpen && <Cover t={w.t} o={w.o} height={720} />}
              </div>
              <div className="pb-2 max-w-[38ch]">
                <p className="nr-urdu text-[24px] leading-[2]" style={{ color: p.gold }} lang="ur">{w.urdu}</p>
                <h3 className="nr-serif text-[44px] sm:text-[56px] leading-[1]">{w.name}</h3>
                <p className="mt-4 text-[16px] leading-relaxed" style={{ color: p.muted }}>{w.line}</p>
                <p className="mt-2 text-[14px]" style={{ color: p.muted }}>{w.count} {w.count === 1 ? "design" : "designs"}</p>
                <Link href={w.href} className="nr-link inline-block mt-6 text-[15.5px]" style={{ color: p.ink }}>See the {w.name.toLowerCase()} designs</Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
