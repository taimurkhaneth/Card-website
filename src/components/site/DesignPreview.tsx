"use client";
import { useState } from "react";
import Invitation from "@/components/invite/Invitation";
import { demoData } from "@/lib/demo";
import type { TemplateRow } from "@/lib/types";

/** A phone that holds the live card at real size, so the opening animation and scrolling work as on a phone. */
export function DesignPreview({ t }: { t: TemplateRow }) {
  const [k, setK] = useState(0);
  const { content, events } = demoData(t.kind);
  return (
    <div className="mx-auto max-w-[390px]">
      <div className="phone">
        <div className="phone-screen h-[min(760px,78vh)]">
          <iframe key={k} src={`/demo/${t.slug}?embed=1`} title={`${t.name} live preview`} className="w-full h-full border-0 bg-white" loading="lazy" />
        </div>
      </div>
      <div className="flex justify-center mt-4">
        <button type="button" onClick={() => setK(x => x + 1)} className="btn btn-ghost btn-sm">Play the opening again</button>
      </div>
      <noscript><Invitation mode="cover" template={t} content={content} events={events} /></noscript>
    </div>
  );
}
