"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import type { TemplateRow } from "@/lib/types";

/** A phone that holds the live invitation at real size, so the opening animation and scrolling work as on a phone.
    The main actions sit inside the phone, under the card, so nobody has to scroll to find them. */
export function DesignPreview({ t, occasion, primary }: { t: TemplateRow; occasion?: string; primary?: ReactNode }) {
  const [k, setK] = useState(0);
  const src = `/demo/${t.slug}?embed=1${occasion ? `&o=${occasion}` : ""}`;
  return (
    <div className="mx-auto w-full max-w-[min(390px,calc((100svh-150px)*.425))]">
      <div className="phone">
        <div className="phone-screen flex flex-col">
          <iframe key={`${k}-${src}`} src={src} title={`${t.name} live preview`} className="block w-full aspect-[390/844] border-0 bg-paper" loading="lazy" />
          <div className="dp-bar">
            {primary}
            <Link href={`/demo/${t.slug}${occasion ? `?o=${occasion}` : ""}`} target="_blank" className="dp-btn">Full screen</Link>
            <button type="button" onClick={() => setK(x => x + 1)} className="dp-btn">Replay</button>
          </div>
        </div>
      </div>
    </div>
  );
}
