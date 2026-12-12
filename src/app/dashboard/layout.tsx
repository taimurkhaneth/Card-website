import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getSetting } from "@/lib/repo";
import { Logo } from "@/components/site/Logo";
import { logout } from "@/app/actions/auth";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const u = await requireUser();
  const name = getSetting("site_name");
  return (
    <div className="min-h-svh bg-[#F7EDE8]">
      <header className="bg-white border-b border-[#ECD9D3] sticky top-0 z-30">
        <div className="mx-auto max-w-[1400px] px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link href="/"><Logo name={name} /></Link>
            <nav className="hidden sm:flex gap-6 text-[15px]">
              <Link href="/dashboard" className="hover:text-anaar">My invitations</Link>
              <Link href="/designs" className="hover:text-anaar">Designs</Link>
              {u.role === "admin" && <Link href="/admin" className="hover:text-anaar">Admin</Link>}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-[15px]">
            <span className="hidden sm:inline text-ink-soft">{u.name}</span>
            <form action={logout}><button className="btn btn-ghost btn-sm">Log out</button></form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
