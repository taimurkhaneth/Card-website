import Link from "next/link";
import { getSetting } from "@/lib/repo";
import { Logo } from "@/components/site/Logo";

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
      <div className="hidden lg:block relative overflow-hidden bg-kohl">
        <div className="absolute inset-x-[14%] top-[12%] bottom-[-10%] arch border border-gota/50" />
        <div className="absolute inset-x-[19%] top-[17%] bottom-[-10%] arch border border-gota/25" />
        <div className="absolute inset-0 grid place-items-center text-center px-16">
          <div>
            <p className="font-urdu text-gota text-[44px] leading-[2.2]" lang="ur" dir="rtl">دعوت نامہ</p>
            <p className="font-display text-paper text-[34px] leading-tight mt-2">One link, every guest, every function</p>
          </div>
        </div>
      </div>
    </div>
  );
}
