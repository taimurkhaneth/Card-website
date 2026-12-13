import Link from "next/link";
import { currentUser } from "@/lib/auth";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-baseline gap-3 whitespace-nowrap ${light ? "text-[#F3F2EE]" : "text-[#1F2B5C]"}`}>
      <span className="nr-serif text-[27px] leading-none">Noor-e-Rasm</span>
      <span className={`nr-urdu text-[15px] leading-none translate-y-[-2px] text-[#B8893A] ${light ? "" : "hidden sm:inline"}`} lang="ur">نورِ رسم</span>
    </span>
  );
}

const NAV = [
  { href: "#occasions", label: "Occasions" },
  { href: "/designs", label: "Designs" },
  { href: "#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export async function HomeHeader() {
  const user = await currentUser();
  return (
    <header className="sticky top-0 z-40 bg-[#F3F2EE]/90 backdrop-blur-md border-b border-[#CFCBC0]/70">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        <Link href="/" aria-label="Noor-e-Rasm home"><Wordmark /></Link>
        <nav className="hidden md:flex items-center gap-9 text-[15px] text-[#1A1F38]">
          {NAV.map(n => <Link key={n.href} href={n.href} className="hover:text-[#C2402A] transition-colors">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-5">
          {user ? (
            <>
              {user.role === "admin" && <Link href="/admin" className="hidden sm:inline text-[15px] hover:text-[#C2402A]">Admin</Link>}
              <Link href="/dashboard" className="nr-btn nr-btn-ink !py-2.5">My invitations</Link>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden sm:inline text-[15px] hover:text-[#C2402A]">Sign in</Link>
              <Link href="/designs" className="nr-btn nr-btn-ink !py-2.5"><span className="sm:hidden">Begin</span><span className="hidden sm:inline">Begin an invitation</span></Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
