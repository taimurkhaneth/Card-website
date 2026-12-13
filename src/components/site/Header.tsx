import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { getSettings } from "@/lib/repo";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";

const NAV = [
  { href: "/designs", label: "Invitations" },
  { href: "/#occasions", label: "Occasions" },
  { href: "/#live-demo", label: "Live demo" },
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export async function Header() {
  const [user, s] = [await currentUser(), getSettings()];
  return (
    <>
      {s.announcement && (
        <div className="bg-kohl text-paper text-center text-sm py-2 px-4">{s.announcement}</div>
      )}
      <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-md border-b border-[#ECD9D3]">
        <div className="mx-auto max-w-[1200px] px-5 h-[68px] flex items-center justify-between gap-6">
          <Link href="/" aria-label={`${s.site_name} home`}><Logo name={s.site_name} /></Link>
          <nav className="hidden md:flex items-center gap-8 text-[15px]">
            {NAV.map(n => <Link key={n.href} href={n.href} className="hover:text-anaar transition-colors">{n.label}</Link>)}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                {user.role === "admin" && <Link href="/admin" className="text-[15px] hover:text-anaar">Admin</Link>}
                <Link href="/dashboard" className="btn btn-dark btn-sm">My invitations</Link>
              </>
            ) : (
              <>
                <Link href="/login" className="text-[15px] hover:text-anaar">Log in</Link>
                <Link href="/designs" className="btn btn-primary btn-sm">Explore invitations</Link>
              </>
            )}
          </div>
          <MobileNav nav={NAV} loggedIn={!!user} isAdmin={user?.role === "admin"} />
        </div>
      </header>
    </>
  );
}
