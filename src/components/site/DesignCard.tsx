"use client";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { occasionForTemplate } from "@/lib/occasions";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { money } from "@/lib/format";

export function DesignCard({ t, currency = "PKR", occasion, showPrice = true }: { t: TemplateRow; currency?: "PKR" | "USD"; occasion?: OccasionKey; showPrice?: boolean }) {
  const { content, events } = demoData(occasion ?? occasionForTemplate(t));
  const price = currency === "USD" ? t.priceUsd : t.pricePkr;
  const href = `/designs/${t.slug}${occasion ? `?o=${occasion}` : ""}`;
  return (
    <Link href={href} className="group block">
      <div className="relative arch overflow-hidden bg-white p-2.5 shadow-[0_24px_50px_-30px_rgba(84,38,63,.5)] ring-1 ring-[#E2D8C2] transition-transform duration-500 group-hover:-translate-y-1.5">
        <div className="arch overflow-hidden">
          <Scaled height={700}>
            <Invitation mode="cover" template={t} content={content} events={events} />
          </Scaled>
        </div>
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-paper/95 px-3 py-1 text-[12.5px] font-medium text-kohl ring-1 ring-gota/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          Open the live invitation
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div>
          <p className="font-display text-[23px] leading-tight">{t.name}</p>
          <p className="text-[15px] text-ink-soft leading-snug mt-0.5">{t.tagline}</p>
        </div>
        {showPrice && <p className="font-semibold shrink-0 pt-1">{money(price, currency)}</p>}
      </div>
    </Link>
  );
}
