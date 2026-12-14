"use client";
/* eslint-disable @next/next/no-img-element */
import { useMemo } from "react";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import { occasionForTemplate, type OccasionKey } from "@/lib/occasions";
import { money } from "@/lib/format";
import { phShow } from "@/lib/ph";
import type { TemplateRow } from "@/lib/types";

/** A design in an arched frame: picture, name, function and price. */
export function ArchCard({ t, occasion, showPrice = true }: { t: TemplateRow; occasion?: OccasionKey; showPrice?: boolean }) {
  const d = useMemo(() => demoData(occasion ?? occasionForTemplate(t)), [t, occasion]);
  const fn = t.occasion || (t.kind === "birthday" ? "Birthday" : t.kind === "event" ? "Celebration" : "Wedding");
  return (
    <Link href={`/designs/${t.slug}${occasion ? `?o=${occasion}` : ""}`} className="nr-zoom group block bg-[#FBF8F2] border-2 border-[#E2D8C2] hover:border-[#4E5E4A] rounded-t-[90px] sm:rounded-t-[130px] rounded-b-[14px] sm:rounded-b-[16px] p-1.5 sm:p-2 pb-3 sm:pb-4 shadow-[0_14px_30px_rgba(47,59,44,.06)] transition-colors">
      <div className="h-[236px] min-[400px]:h-[262px] sm:h-[360px] rounded-t-[84px] sm:rounded-t-[122px] rounded-b-[10px] overflow-hidden bg-[#E9E2D3]">
        {t.art && !occasion
          ? <img src={`/designs/show/${t.slug}.webp`} alt={`${t.name} invitation`} loading="lazy" decoding="async" style={{ background: phShow(t.slug) }} className="w-full h-full object-cover" />
          : <Scaled height={760}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled>}
      </div>
      <div className="text-center pt-3 px-1">
        <p className="nr-serif text-[16px] sm:text-[20px] leading-tight text-[#2F3B2C]">{t.name}</p>
        <p className="text-[11.5px] sm:text-[13px] text-[#4E5E4A] mt-1 sm:mt-0.5">{fn} · {t.category}{showPrice ? ` · ${money(t.pricePkr, "PKR")}` : ""}</p>
      </div>
    </Link>
  );
}
