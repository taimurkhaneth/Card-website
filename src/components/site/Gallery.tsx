"use client";
import { useMemo, useState } from "react";
import type { TemplateRow } from "@/lib/types";
import { DesignCard } from "./DesignCard";

export function Gallery({ templates, initial = "All" }: { templates: TemplateRow[]; initial?: string }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(templates.map(t => t.category)))], [templates]);
  const [cat, setCat] = useState(cats.includes(initial) ? initial : "All");
  const [cur, setCur] = useState<"PKR" | "USD">("PKR");
  const list = cat === "All" ? templates : templates.filter(t => t.category === cat);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter designs">
          {cats.map(c => (
            <button key={c} type="button" role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-[15px] transition ${cat === c ? "bg-kohl text-white" : "bg-white ring-1 ring-[#E3D3D6] hover:ring-kohl"}`}>
              {c}
            </button>
          ))}
        </div>
        <label className="text-[15px] text-ink-soft flex items-center gap-2">
          Prices in
          <select className="input !w-auto !py-1.5" value={cur} onChange={e => setCur(e.target.value as "PKR" | "USD")}>
            <option value="PKR">Rupees</option><option value="USD">Dollars</option>
          </select>
        </label>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {list.map(t => <DesignCard key={t.id} t={t} currency={cur} />)}
      </div>
    </>
  );
}
