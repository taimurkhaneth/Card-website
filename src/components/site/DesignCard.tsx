"use client";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";
import { money } from "@/lib/format";

export function DesignCard({ t, currency = "PKR" }: { t: TemplateRow; currency?: "PKR" | "USD" }) {
  const { content, events } = demoData(t.kind);
  const price = currency === "USD" ? t.priceUsd : t.pricePkr;
  const compare = currency === "USD" ? t.compareUsd : t.comparePkr;
  return (
    <Link href={`/designs/${t.slug}`} className="group block">
      <div className="arch overflow-hidden bg-white p-2.5 shadow-[0_24px_50px_-30px_rgba(30,27,58,.5)] ring-1 ring-[#EADDE0] transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="arch overflow-hidden">
          <Scaled height={700}>
            <Invitation mode="cover" template={t} content={content} events={events} />
          </Scaled>
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div>
          <p className="font-display text-[22px] leading-tight">{t.name}</p>
          <p className="text-[15px] text-ink-soft leading-snug mt-0.5">{t.tagline}</p>
        </div>
        <div className="text-right shrink-0 pt-1">
          <p className="font-semibold">{money(price, currency)}</p>
          {compare ? <p className="text-sm text-ink-soft line-through">{money(compare, currency)}</p> : null}
        </div>
      </div>
    </Link>
  );
}
