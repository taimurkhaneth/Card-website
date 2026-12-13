import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getSetting, stats } from "@/lib/repo";
import { LogoMark } from "@/components/site/Logo";
import { logout } from "@/app/actions/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata = { title: "Admin" };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const u = await requireAdmin();
  const name = getSetting("site_name");
  const s = stats();
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[248px_1fr] bg-[#F6F2EA]">
      <aside className="bg-kohl text-paper/80 lg:sticky lg:top-0 lg:h-svh flex flex-col">
        <div className="px-5 h-16 flex items-center justify-between lg:justify-start gap-2.5 border-b border-white/10">
          <Link href="/admin" className="flex items-center gap-2.5 text-paper">
            <LogoMark gold className="h-8 w-auto" />
            <span className="font-display uppercase tracking-[0.14em] text-[15px] whitespace-nowrap">{name}</span>
          </Link>
          <span className="text-xs bg-white/10 rounded-full px-2 py-0.5 lg:ml-auto">Admin</span>
        </div>
        <AdminNav pending={s.pending} />
        <div className="mt-auto p-4 border-t border-white/10 hidden lg:block">
          <p className="text-sm text-paper">{u.name}</p>
          <p className="text-xs text-paper/50 truncate">{u.email}</p>
          <div className="flex gap-2 mt-3">
            <Link href="/" className="text-xs px-3 py-1.5 rounded-full ring-1 ring-white/20 hover:ring-white/50">View site</Link>
            <form action={logout}><button className="text-xs px-3 py-1.5 rounded-full ring-1 ring-white/20 hover:ring-white/50">Log out</button></form>
          </div>
        </div>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
