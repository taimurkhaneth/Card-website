"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/designs", label: "Invitations" },
  { href: "/live-demo", label: "Live demo" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Custom design" },
];

/** Header over the hero image: wordmark, glass link bar, and account actions. */
export function SiteNav({ signedIn, isAdmin, solid = false }: { signedIn: boolean; isAdmin: boolean; solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const path = usePathname() || "/";
  const active = LINKS.filter(l => !l.href.includes("#")).map(l => l.href).filter(h => h === "/" ? path === "/" : path.startsWith(h)).pop() ?? "";
  return (
    <header className={solid ? "sticky top-0 z-40 bg-[#34432F] border-b border-[rgba(232,212,168,.3)]" : "relative z-20"}>
      <nav aria-label="Main" className={`nr-wrap ${solid ? "py-3" : "py-5"} flex items-center justify-between gap-3 sm:gap-6`}>
        <Link href="/" className="flex items-center gap-2 sm:gap-3 min-w-0 text-[#F8F5EF] [text-shadow:0_2px_12px_rgba(0,0,0,.45)]" aria-label="Noor-e-Rasm home">
          <span className="relative shrink-0 grid place-items-center">
            <span aria-hidden className="absolute -inset-x-3 -inset-y-2 rounded-full bg-[radial-gradient(closest-side,rgba(24,32,22,.6),rgba(24,32,22,.25)_60%,transparent)]" />
            <img src="/home/monogram-nav.webp" alt="" width={92} height={39} className="relative w-[42px] min-[360px]:w-[50px] sm:w-[84px] h-auto [filter:drop-shadow(0_1px_3px_rgba(0,0,0,.6))]" />
          </span>
          <span className="nr-serif text-[16px] min-[360px]:text-[19px] sm:text-[26px] leading-none whitespace-nowrap">Noor-e-Rasm</span>
          <span aria-hidden className="hidden 2xl:block w-px h-6 bg-[#F1E2BE]/50" />
          <span className="hidden 2xl:block nr-urdu text-[17px] leading-none text-[#F1E2BE] translate-y-[3px]" lang="ur">نورِ رسم</span>
        </Link>

        <div className="nr-glass hidden min-[1200px]:flex items-center gap-0.5 xl:gap-1 p-1.5 rounded-full text-[14px] xl:text-[14.5px] text-[#F8F5EF] whitespace-nowrap">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} aria-current={l.href === active ? "page" : undefined} className={`whitespace-nowrap px-3 xl:px-4 2xl:px-5 py-2.5 rounded-full transition-colors hover:bg-white/10 ${l.href === active ? "bg-[rgba(248,245,239,.18)]" : ""}`}>{l.label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
          <Link href="/designs" aria-label="Search designs" className="hidden sm:flex w-11 h-11 items-center justify-center text-[#F8F5EF]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          </Link>
          {signedIn ? (
            <>
              {isAdmin && <Link href="/admin" className="hidden sm:inline text-[#F8F5EF] text-[14.5px] px-2 xl:px-3 whitespace-nowrap">Admin</Link>}
              <Link href="/dashboard" className="nr-btn nr-btn-gold !min-h-[44px] !px-3 min-[360px]:!px-5 text-[13px] min-[360px]:text-[14px] whitespace-nowrap">My invitations</Link>
            </>
          ) : (
            <Link href="/login" className="nr-btn nr-btn-gold !min-h-[44px] !px-3.5 min-[360px]:!px-5 text-[13px] min-[360px]:text-[14px] whitespace-nowrap">Sign in</Link>
          )}
          <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Menu"
            className="min-[1200px]:hidden w-11 h-11 shrink-0 rounded-full nr-glass flex items-center justify-center text-[#F8F5EF]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="min-[1200px]:hidden nr-wrap -mt-2 pb-4">
          <div className="nr-glass rounded-2xl p-2 grid text-[#F8F5EF]">
            {LINKS.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-4 py-3 rounded-xl hover:bg-white/10">{l.label}</Link>)}
          </div>
        </div>
      )}
    </header>
  );
}
