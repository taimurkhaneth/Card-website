import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { OCCASIONS } from "@/lib/occasions";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { OccasionIcon } from "./Ornaments";
import { currentTheme } from "@/lib/theme";

const NAV_ROYALE = [
  { href: "/", label: "Home" },
  { href: "/invitations/wedding", label: "Weddings" },
  { href: "/designs", label: "All invitations" },
  { href: "/#occasions", label: "Occasions" },
  { href: "/#how", label: "How it works" },
  { href: "/contact", label: "Contact" },
];

const NAV_CLASSIC = [
  { href: "/", label: "Home" },
  { href: "/designs", label: "Collections" },
  { href: "/#occasions", label: "Occasions" },
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export async function Header() {
  const [user, s, theme] = [await currentUser(), getSettings(), await currentTheme()];
  const royale = theme === "royale";
  const NAV = royale ? NAV_ROYALE : NAV_CLASSIC;
  return (
    <>
      {s.announcement && (
        <div className="bg-kohl text-paper text-center text-sm py-2 px-4">{s.announcement}</div>
      )}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b ${royale ? "bg-paper/80 border-champagne/70" : "bg-paper/90 border-[#ECD9D3]"}`}>
        <div className="mx-auto max-w-[1280px] px-5 h-[76px] flex items-center justify-between gap-6">
          <Link href="/" aria-label={`${s.site_name} home`}><Logo name={s.site_name} tagline /></Link>
          <nav className="hidden lg:flex items-center gap-7 text-[15px]">
            {NAV.map(n => n.label === "Occasions" ? (
              <div key={n.href} className="relative group">
                <Link href={n.href} className="inline-flex items-center gap-1 hover:text-gota transition-colors py-6">
                  {n.label}
                  <svg viewBox="0 0 12 12" className="w-3 h-3 transition-transform group-hover:rotate-180" aria-hidden><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                </Link>
                <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 transition-all absolute left-1/2 -translate-x-1/2 top-full w-[440px] rounded-2xl bg-paper border border-[#ECD9D3] shadow-[0_24px_60px_-24px_rgba(84,38,63,.45)] p-3 grid grid-cols-2 gap-1">
                  {OCCASIONS.map(o => (
                    <Link key={o.key} href={`/invitations/${o.key}`} className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-rose/70">
                      <span className="w-9 h-9 rounded-full bg-rose grid place-items-center text-kohl shrink-0"><OccasionIcon name={o.key} className="w-5 h-5" /></span>
                      <span className="text-[14.5px] leading-tight">{o.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} className="hover:text-gota transition-colors">{n.label}</Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                {user.role === "admin" && <Link href="/admin" className="text-[15px] hover:text-gota">Admin</Link>}
                <Link href="/dashboard" className="btn btn-dark btn-sm">My invitations</Link>
              </>
            ) : (
              <>
                {royale ? <Link href="/login" className="text-[15px] px-2 hover:text-gota">Sign in</Link> : <Link href="/login" className="btn btn-ghost btn-sm !px-5 !py-2.5">Sign in</Link>}
                <Link href="/designs" className="btn btn-primary btn-sm !px-5 !py-2.5">{royale ? "Explore invitations" : "Get started"}</Link>
              </>
            )}
          </div>
          <MobileNav nav={NAV} loggedIn={!!user} isAdmin={user?.role === "admin"} />
        </div>
      </header>
    </>
  );
}
