/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Divider, HangingLantern } from "@/components/home/Deco";

/** Sage band at the top of inner pages: breadcrumb, title and a script subtitle. */
export function PageHero({ crumbs, title, script, children }: { crumbs: [string, string?][]; title: string; script?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden text-[#F8F5EF]" style={{ background: "linear-gradient(90deg,#34432F,#4E5E4A 55%,#5F6E58)" }}>
      <img src="/home/leaves-dark-left.webp" alt="" aria-hidden className="hidden sm:block pointer-events-none absolute left-0 top-0 w-[360px] h-[260px] object-cover opacity-80 nr-fade-corner-tl" />
      <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="hidden sm:block pointer-events-none absolute right-0 top-0 w-[360px] h-[260px] object-cover opacity-80 nr-fade-corner-tr" />
      <HangingLantern className="hidden md:block left-[11%] lg:left-[15%] w-[46px] lg:w-[54px]" chain={64} />
      <HangingLantern className="hidden md:block right-[11%] lg:right-[15%] w-[46px] lg:w-[54px]" chain={96} delay={-1800} />
      <div className="relative nr-wrap pt-12 pb-20 text-center">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[#E3E8DD]">
          {crumbs.map(([label, href], i) => (
            <span key={label}>{i > 0 && <span aria-hidden>  /  </span>}{href ? <Link href={href} className="hover:underline">{label}</Link> : <span aria-current="page">{label}</span>}</span>
          ))}
        </nav>
        <h1 className="nr-serif text-[40px] sm:text-[56px] leading-[1.05] mt-3">{title}</h1>
        {script && <p className="nr-script text-[32px] sm:text-[40px] text-[#F1E2BE] leading-tight mt-1">{script}</p>}
        <Divider className="mt-2 opacity-95" />
        {children}
      </div>
      <svg aria-hidden viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute left-0 -bottom-px w-full h-[60px]"><path d="M0 45 C240 0 480 80 720 40 C960 0 1200 70 1440 28 L1440 70 L0 70 Z" fill="#F6F2EA" /></svg>
    </section>
  );
}
