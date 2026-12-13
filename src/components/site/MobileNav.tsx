"use client";
import Link from "next/link";
import { useState } from "react";

export function MobileNav({ nav, loggedIn, isAdmin }: { nav: { href: string; label: string }[]; loggedIn: boolean; isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(o => !o)} className="w-10 h-10 grid place-items-center rounded-full border border-[#D8BFB6]">
        <span className="relative block w-4 h-3">
          <span className={`absolute left-0 right-0 h-[1.5px] bg-kohl transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 right-0 top-1.5 h-[1.5px] bg-kohl transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 right-0 h-[1.5px] bg-kohl transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-[68px] bg-paper border-b border-[#ECD9D3] px-5 py-4 grid gap-1 shadow-lg">
          {nav.map(n => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-lg border-b border-[#ECD9D3]">{n.label}</Link>)}
          {isAdmin && <Link href="/admin" className="py-3 text-lg border-b border-[#ECD9D3]">Admin</Link>}
          <div className="flex gap-3 pt-4">
            {loggedIn ? <Link href="/dashboard" className="btn btn-dark flex-1">My invitations</Link> : (
              <>
                <Link href="/login" className="btn btn-ghost flex-1">Log in</Link>
                <Link href="/designs" className="btn btn-primary flex-1">Explore invitations</Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
