"use client";
import { useMemo } from "react";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import type { OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";

/** A real invitation cover, scaled to fit its box. */
export function Cover({ t, o, height = 760, width = 390 }: { t: TemplateRow; o: OccasionKey; height?: number; width?: number }) {
  const d = useMemo(() => demoData(o), [o]);
  return <Scaled width={width} height={height}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled>;
}
