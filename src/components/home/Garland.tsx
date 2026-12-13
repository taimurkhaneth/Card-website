import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { Cover } from "./Cover";
import { Vine } from "./Botanical";

export type Hung = { name: string; urdu: string; line: string; href: string; o: OccasionKey; t: TemplateRow };

/* Celebrations hung from a flowering vine, each frame on a fine thread. */
export function Garland({ items }: { items: Hung[] }) {
  const tilt = [-2.2, 1.6, -1.2, 2, -1.8, 1.2, -1.4];
  return (
    <div className="-mx-5 sm:-mx-8 overflow-x-auto pb-6 [scrollbar-width:thin]">
      <div className="relative w-max px-5 sm:px-8 min-w-full">
        <Vine className="absolute left-0 right-0 top-0 w-full h-[56px]" />
        <div className="flex gap-8 sm:gap-10 pt-6">
          {items.map((it, n) => (
            <Link key={it.name} href={it.href} className="nr-hang group block w-[210px] sm:w-[230px] shrink-0" style={{ transform: `rotate(${tilt[n % tilt.length]}deg)`, marginTop: n % 2 ? 26 : 8 }}>
              <span aria-hidden className="block mx-auto w-px h-10 bg-[#E8D4A8]" />
              <span aria-hidden className="block mx-auto -mt-1 w-2.5 h-2.5 rounded-full bg-[#C7B2CD] ring-1 ring-[#80658C]" />
              <div className="mt-1 rounded-[4px] bg-[#FFFDF9] p-2 shadow-[0_0_0_1px_#E8D4A8,0_30px_50px_-34px_rgba(53,33,63,.55)]">
                <div className="overflow-hidden rounded-[2px] h-[300px] sm:h-[330px]">
                  <div className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"><Cover t={it.t} o={it.o} height={720} /></div>
                </div>
              </div>
              <div className="text-center mt-4">
                <p className="nr-urdu text-[#A88A52] text-[17px] leading-[1.9]" lang="ur">{it.urdu}</p>
                <p className="nr-serif text-[26px] leading-tight">{it.name}</p>
                <p className="text-[14px] text-[#6C5876] mt-1 leading-snug">{it.line}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
