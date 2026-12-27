import Link from "next/link";
import { PLANS, type PlanKey } from "@/lib/plans";

const rs = (n: number) => `Rs ${n.toLocaleString("en-PK")}`;

/** The four plans side by side (two by two on a phone). The plan of the design being viewed is marked. */
export function PlanCards({ current, compact = false, orderSlug }: { current?: PlanKey; compact?: boolean; orderSlug?: string }) {
  return (
    <div className={`grid gap-3 ${compact ? "grid-cols-1 min-[360px]:grid-cols-2" : "grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4"}`}>
      {PLANS.map(p => {
        const on = p.key === current;
        return (
          <Link key={p.key} href={orderSlug && (p.key === current || p.key === "dawatnama" || p.key === "guests") ? `/order/${orderSlug}${p.key === current ? "" : `?plan=${p.key}`}` : p.href} aria-current={on ? "true" : undefined}
            className={`relative flex flex-col rounded-[18px] p-4 sm:p-5 transition ${on ? "bg-kohl text-paper shadow-[0_24px_50px_-28px_rgba(30,40,28,.9)]" : "bg-white ring-1 ring-[#E2D8C2] hover:ring-kohl"}`}>
            {on && <span className="absolute -top-2.5 left-4 rounded-full bg-gota px-2.5 py-0.5 text-[11.5px] font-semibold text-kohl">This design</span>}
            <span className="font-display text-[19px] sm:text-[21px] leading-tight">{p.name}</span>
            <span className="mt-2 text-[22px] sm:text-[26px] font-semibold leading-none">{rs(p.pkr)}</span>
            <span className={`mt-1 text-[12.5px] ${on ? "text-paper/70" : "text-ink-soft"}`}>${p.usd} from abroad · {p.days}</span>
            {!compact && <ul className="mt-4 grid gap-2 text-[14px]">
              {p.points.map(pt => (
                <li key={pt} className="flex gap-2">
                  <svg viewBox="0 0 16 16" className="mt-[3px] h-3.5 w-3.5 shrink-0 text-gota" aria-hidden><path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>}
            {compact && <span className={`mt-2 text-[13px] leading-snug ${on ? "text-paper/85" : "text-ink-soft"}`}>{p.short}</span>}
          </Link>
        );
      })}
    </div>
  );
}
