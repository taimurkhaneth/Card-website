import Link from "next/link";
import { getSetting } from "@/lib/repo";
import { Logo, LogoFull } from "@/components/site/Logo";

export function AuthShell({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  const name = getSetting("site_name");
  return (
    <div className="min-h-svh grid lg:grid-cols-2">
      <div className="flex flex-col px-6 sm:px-12 py-8">
        <Link href="/" className="w-fit"><Logo name={name} /></Link>
        <div className="flex-1 grid place-items-center py-12">
          <div className="w-full max-w-[400px]">
            <h1 className="font-display text-[40px] leading-[1.05]">{title}</h1>
            <p className="text-ink-soft mt-2 mb-8">{sub}</p>
            {children}
          </div>
        </div>
      </div>
      <div className="hidden lg:block relative overflow-hidden bg-[#2F3B2C]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/designs/show/walima-elegance.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#26301F]/80 via-[#26301F]/10 to-transparent" />
        <div className="absolute left-10 right-10 bottom-10 rounded-[22px] px-8 py-7 text-center text-[#F8F5EF] border border-[#E8D4A8]/40 bg-[#26301F]/50 backdrop-blur-md">
          <LogoFull gold className="w-[200px] h-auto mx-auto" />
          <p className="mt-3 text-[15px] text-[#E3E8DD]">Your invitations, replies and guest lists, all in one place.</p>
        </div>
      </div>
    </div>
  );
}
