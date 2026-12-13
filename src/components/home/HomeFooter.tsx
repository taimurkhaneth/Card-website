import Link from "next/link";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";
import { OCCASIONS } from "@/lib/occasions";
import { Wordmark } from "./HomeHeader";

export function HomeFooter() {
  const s = getSettings();
  return (
    <footer className="bg-[#35213F] text-[#F8F5EF]/75">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 pt-20 pb-12 grid gap-14 md:grid-cols-[1.3fr_1fr_.8fr_.8fr]">
        <div>
          <Wordmark light />
          <p className="mt-5 max-w-[34ch] leading-relaxed">Invitations for every reason a family gathers, opened on any phone.</p>
        </div>
        <div>
          <p className="text-[#F8F5EF] mb-4">Occasions</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
            {OCCASIONS.map(o => <li key={o.key}><Link href={`/invitations/${o.key}`} className="hover:text-[#F8F5EF]">{o.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-[#F8F5EF] mb-4">Studio</p>
          <ul className="grid gap-2 text-[15px]">
            {[["/designs", "All designs"], ["/pricing", "Pricing"], ["/about", "About"], ["/faq", "Questions"], ["/terms", "Terms and refunds"], ["/privacy", "Privacy"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="hover:text-[#F8F5EF]">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[#F8F5EF] mb-4">Talk to us</p>
          <ul className="grid gap-2 text-[15px]">
            <li><a href={waLink(s.whatsapp, "Hi, I have a question about an invitation")} target="_blank" rel="noreferrer" className="hover:text-[#F8F5EF]">WhatsApp</a></li>
            <li><a href={`mailto:${s.support_email}`} className="hover:text-[#F8F5EF] break-all">{s.support_email}</a></li>
            <li><Link href="/contact" className="hover:text-[#F8F5EF]">Contact page</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-6 text-[14px] flex flex-wrap justify-between gap-3 text-[#F8F5EF]/50">
          <p>© {new Date().getFullYear()} {s.site_name}</p>
          <p className="nr-urdu" lang="ur" dir="rtl">آپ کی خوشی، ہر گھر تک</p>
        </div>
      </div>
    </footer>
  );
}
