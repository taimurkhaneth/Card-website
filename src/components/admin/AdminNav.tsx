"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/analytics", label: "Visitors" },
  { href: "/admin/orders", label: "Payments" },
  { href: "/admin/templates", label: "Designs" },
  { href: "/admin/invitations", label: "Invitations" },
  { href: "/admin/sites", label: "Websites" },
  { href: "/admin/users", label: "Customers" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav({ pending }: { pending: number }) {
  const path = usePathname();
  return (
    <nav className="flex lg:flex-col gap-1 p-3 overflow-x-auto">
      {ITEMS.map(i => {
        const on = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-[15px] whitespace-nowrap transition ${on ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"}`}>
            {i.label}
            {i.href === "/admin/orders" && pending > 0 && <span className="text-xs bg-anaar text-white rounded-full px-2 py-0.5">{pending}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
