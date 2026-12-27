"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { can, type Section } from "@/lib/roles";

const I = (d: string): ReactNode => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;

const GROUPS: { title: string; items: { href: string; label: string; sec: Section; icon: ReactNode }[] }[] = [
  { title: "Business", items: [
    { href: "/admin", label: "Overview", sec: "overview", icon: I("M3 12l9-8 9 8M5 10v10h14V10") },
    { href: "/admin/requests", label: "Orders", sec: "orders", icon: I("M6 2l-2 4v14a2 2 0 002 2h12a2 2 0 002-2V6l-2-4zM4 6h16M16 10a4 4 0 01-8 0") },
    { href: "/admin/funnel", label: "Customer journey", sec: "analytics", icon: I("M3 4h18l-7 8v6l-4 2v-8z") },
    { href: "/admin/analytics", label: "Visitors", sec: "analytics", icon: I("M4 19V9M10 19V5M16 19v-7M22 19H2") },
    { href: "/admin/orders", label: "Card payments", sec: "orders", icon: I("M3 7h18v12H3zM3 11h18M7 15h3") },
  ] },
  { title: "Shop", items: [
    { href: "/admin/templates", label: "Designs", sec: "designs", icon: I("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z") },
    { href: "/admin/pricing", label: "Prices and offers", sec: "pricing", icon: I("M20 12l-8 8-9-9V3h8zM7.5 7.5h.01") },
  ] },
  { title: "Customers", items: [
    { href: "/admin/invitations", label: "Cards", sec: "invitations", icon: I("M4 6h16v12H4zM4 7l8 6 8-6") },
    { href: "/admin/sites", label: "Dawatnamas", sec: "sites", icon: I("M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18") },
    { href: "/admin/users", label: "Customers", sec: "customers", icon: I("M16 19v-1a4 4 0 00-8 0v1M12 11a3 3 0 100-6 3 3 0 000 6M20 19v-1a3 3 0 00-2-2.8M17 5.2a3 3 0 010 5.6") },
  ] },
  { title: "Marketing", items: [
    { href: "/admin/marketing", label: "Marketing", sec: "marketing", icon: I("M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM16 8a5 5 0 010 8M19 5a9 9 0 010 14") },
    { href: "/admin/whatsapp", label: "WhatsApp", sec: "marketing", icon: I("M20 12a8 8 0 01-11.8 7L4 20l1-4.1A8 8 0 1120 12z") },
  ] },
  { title: "Admin", items: [
    { href: "/admin/team", label: "Team", sec: "team", icon: I("M12 12a4 4 0 100-8 4 4 0 000 8M4 21a8 8 0 0116 0") },
    { href: "/admin/activity", label: "Activity", sec: "team", icon: I("M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18") },
    { href: "/admin/settings", label: "Settings", sec: "settings", icon: I("M12 15a3 3 0 100-6 3 3 0 000 6M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z") },
  ] },
];

export function AdminNav({ pending, role, openOrders = 0 }: { pending: number; role: string; openOrders?: number }) {
  const path = usePathname();
  return (
    <nav className="flex lg:flex-col gap-1 lg:gap-5 p-3 lg:py-5 overflow-x-auto" aria-label="Admin">
      {GROUPS.map(g => {
        const items = g.items.filter(i => can(role, i.sec));
        if (!items.length) return null;
        return (
          <div key={g.title} className="flex lg:flex-col gap-1 lg:gap-0.5">
            <p className="hidden lg:block px-3 pb-1.5 text-[11.5px] text-paper/40">{g.title}</p>
            {items.map(i => {
              const on = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
              return (
                <Link key={i.href} href={i.href} aria-current={on ? "page" : undefined}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[14.5px] whitespace-nowrap transition ${on ? "bg-white/12 text-white shadow-[inset_2px_0_0_#E9D3A0]" : "text-paper/75 hover:bg-white/6 hover:text-white"}`}>
                  <span className={on ? "text-[#E9D3A0]" : "text-paper/50"}>{i.icon}</span>
                  <span className="flex-1">{i.label}</span>
                  {i.href === "/admin/requests" && openOrders > 0 && <span className="text-[11px] font-semibold bg-[#E9D3A0] text-kohl rounded-full px-2 py-0.5">{openOrders}</span>}
                  {i.href === "/admin/orders" && pending > 0 && <span className="text-[11px] font-semibold bg-[#E9D3A0] text-kohl rounded-full px-2 py-0.5">{pending}</span>}
                </Link>
              );
            })}
          </div>
        );
      })}
    </nav>
  );
}
