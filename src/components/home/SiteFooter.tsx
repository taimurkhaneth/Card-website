/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

/** Footer shared by every public page. */
export function SiteFooter() {
  const s = getSettings();
  return (
    <footer className="relative overflow-hidden bg-[#2F3B2C] text-[#F8F5EF]">
      <img src="/home/leaves-dark-left.webp" alt="" aria-hidden className="pointer-events-none absolute left-0 top-0 w-[360px] h-[260px] object-cover opacity-70 nr-fade-corner-tl" />
      <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="pointer-events-none absolute right-0 top-0 w-[360px] h-[260px] object-cover opacity-70 nr-fade-corner-tr" />
      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 pt-20 pb-9 text-center">
        <img src="/home/logo-full.webp" alt="Noor-e-Rasm" width={260} height={153} className="mx-auto w-[220px] sm:w-[260px] h-auto" />
        <p className="nr-urdu text-[20px] leading-[2] text-[#F1E2BE] mt-1" lang="ur">نورِ رسم</p>
        <p className="mt-3 mb-7 text-[17px] text-[#E3E8DD]">Ready to begin? Try any design free with your own names.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/designs" className="nr-btn nr-btn-gold">Browse designs</Link>
          {s.whatsapp && <a href={waLink(s.whatsapp, "Hi, I have a question about an invitation")} target="_blank" rel="noreferrer" className="nr-btn nr-btn-line">Chat on WhatsApp</a>}
        </div>
        <ul aria-label="Find us" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center text-[15px] text-[#F1E2BE]">
          {s.instagram && <li><a href={s.instagram} target="_blank" rel="noreferrer" className="hover:underline">Instagram</a></li>}
          {s.tiktok && <li><a href={s.tiktok} target="_blank" rel="noreferrer" className="hover:underline">TikTok</a></li>}
          {s.whatsapp && <li><a href={waLink(s.whatsapp)} target="_blank" rel="noreferrer" className="hover:underline">WhatsApp +{s.whatsapp}</a></li>}
          <li><a href={`mailto:${s.support_email}`} className="hover:underline">{s.support_email}</a></li>
        </ul>
        <nav aria-label="Footer" className="mt-14 pt-6 border-t border-[rgba(232,212,168,.25)] flex flex-wrap gap-x-7 gap-y-2.5 justify-center text-[14px] text-[#E3E8DD]">
          {[["/invitations/wedding", "Weddings"], ["/invitations/nikah", "Nikah"], ["/invitations/mehndi", "Mehndi"], ["/invitations/baraat", "Baraat"], ["/invitations/walima", "Walima"], ["/invitations/aqiqah", "Aqiqah"], ["/invitations/birthday", "Birthdays"], ["/pricing", "Pricing"], ["/faq", "FAQ"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"]].map(([h, l]) => (
            <Link key={h} href={h} className="hover:text-[#F1E2BE]">{l}</Link>
          ))}
        </nav>
        <p className="mt-5 text-[13px] text-[#C9D1C3]">© {new Date().getFullYear()} Noor-e-Rasm · noorerasm.com</p>
      </div>
    </footer>
  );
}
