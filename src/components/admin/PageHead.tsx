import type { ReactNode } from "react";
import { Help } from "./Help";

export function PageHead({ title, sub, action, help }: { title: string; sub?: string; action?: ReactNode; help?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
      <div className="min-w-0">
        <h1 className="font-display text-[30px] sm:text-[36px] leading-tight flex items-center gap-3">{title}{help && <Help label={`About ${title}`}>{help}</Help>}</h1>
        {sub && <p className="text-ink-soft mt-1 max-w-[80ch]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/** A section title with an optional (i) explanation and a one-line hint under it. */
export function SectionHead({ title, sub, help, action }: { title: string; sub?: string; help?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
      <div className="min-w-0">
        <h2 className="font-semibold text-[17px] flex items-center gap-2">{title}{help && <Help label={`About ${title}`}>{help}</Help>}</h2>
        {sub && <p className="text-sm text-ink-soft mt-0.5">{sub}</p>}
      </div>
      {action}
    </div>
  );
}
