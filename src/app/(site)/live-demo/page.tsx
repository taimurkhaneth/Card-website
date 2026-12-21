/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { listTemplates } from "@/lib/repo";
import { SAMPLES } from "@/lib/samples";

export const metadata = { title: "Live demos | Noor-e-Rasm" };
export const dynamic = "force-dynamic";

/** Every live demo in one place: animated cards first, then the invitation websites. */
export default function LiveDemo() {
  const cards = listTemplates({ activeOnly: true }).filter(t => t.format === "animated" && t.art).slice(0, 30);
  const sites = SAMPLES as { slug: string; name: string; line: string; kind?: string }[];
  return (
    <div className="nr-wrap pt-12 pb-24">
      <p className="nr-script text-[44px] text-[#9C7B45] leading-none text-center">Live demos</p>
      <h1 className="nr-serif text-[40px] sm:text-[52px] leading-[1.05] text-center mt-2">Open one and try it as a guest would</h1>
      <p className="text-center text-[#4E5E4A] mt-3 max-w-[60ch] mx-auto">Tap a card to open its live demo. On a phone it fills the screen; on a laptop it opens inside a phone.</p>

      <h2 className="nr-serif text-[30px] mt-14 mb-5">Animated cards</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {cards.map(t => (
          <Link key={t.slug} href={`/demo/${t.slug}`} className="group block">
            <span className="block overflow-hidden rounded-t-[90px] rounded-b-[14px] bg-[#E9E2D3] aspect-[2/3]">
              <img src={`/designs/show/${t.slug}.webp`} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </span>
            <span className="block nr-serif text-[19px] text-center mt-2">{t.name}</span>
          </Link>
        ))}
      </div>
      <div className="text-center mt-6"><Link href="/designs" className="underline">See all card designs</Link></div>

      <h2 className="nr-serif text-[30px] mt-16 mb-5">Invitation websites</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {sites.map(s => (
          <Link key={s.slug} href={`/w/${s.slug}`} className="group block">
            <span className="block overflow-hidden rounded-t-[90px] rounded-b-[14px] bg-[#E9E2D3] aspect-[9/16]">
              <img src={`/sites/thumbs/${s.slug}.webp`} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
            </span>
            <span className="block nr-serif text-[19px] text-center mt-2">{s.name}</span>
            <span className="block text-[12.5px] text-[#4E5E4A] text-center">{s.kind === "birthday" ? "Birthday website" : s.kind === "aqiqah" ? "Aqiqah website" : "Wedding website"}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
