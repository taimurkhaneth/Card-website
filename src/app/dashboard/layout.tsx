import { isStaff } from "@/lib/roles";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { getSetting } from "@/lib/repo";
import { Logo } from "@/components/site/Logo";
import { logout } from "@/app/actions/auth";

export default async function DashLayout({ children }: { children: React.ReactNode }) {
  const u = await requireUser();
  const name = getSetting("site_name");
  return (
    <div className="min-h-svh bg-[#F6F2EA]">
      <header className="bg-[#34432F] text-[#F8F5EF] border-b border-[rgba(232,212,168,.3)] sticky top-0 z-30">
        <div className="mx-auto max-w-[1400px] px-3.5 min-[360px]:px-5 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-8 min-w-0">
            <Link href="/" className="min-w-0"><Logo name={name} light /></Link>
            <nav className="hidden sm:flex gap-6 text-[15px]">
              <Link href="/dashboard" className="hover:text-[#F1E2BE]">My invitations</Link>
              <Link href="/designs" className="hover:text-[#F1E2BE]">Designs</Link>
              {isStaff(u.role) && <Link href="/admin" className="hover:text-[#F1E2BE]">Admin</Link>}
            </nav>
          </div>
          <div className="flex items-center gap-4 text-[15px] shrink-0">
            <span className="hidden sm:inline text-[#E3E8DD]">{u.name}</span>
            <form action={logout}><button className="btn btn-sm !bg-[#F1E2BE] !text-[#26301F] !whitespace-nowrap">Log out</button></form>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
