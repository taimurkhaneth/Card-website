"use client";
import { useState } from "react";
import type { TemplateRow } from "@/lib/types";

/** A phone that holds the live invitation at real size, so the opening animation and scrolling work as on a phone. */
export function DesignPreview({ t, occasion }: { t: TemplateRow; occasion?: string }) {
  const [k, setK] = useState(0);
  const src = `/demo/${t.slug}?embed=1${occasion ? `&o=${occasion}` : ""}`;
  return (
    <div className="mx-auto max-w-[390px]">
      <div className="phone">
        <div className="phone-screen h-[min(760px,78vh)]">
          <iframe key={`${k}-${src}`} src={src} title={`${t.name} live preview`} className="w-full h-full border-0 bg-paper" loading="lazy" />
        </div>
      </div>
      <div className="flex justify-center mt-4">
        <button type="button" onClick={() => setK(x => x + 1)} className="btn btn-ghost btn-sm">Play the opening again</button>
      </div>
    </div>
  );
}
