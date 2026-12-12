import Link from "next/link";
import { getSettings } from "@/lib/repo";
import { LogoFull } from "./Logo";
import { waLink } from "@/lib/format";

export function Footer() {
  const s = getSettings();
  return (
    <footer className="bg-kohl text-paper/80 mt-0">
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-10 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <LogoFull gold className="w-56 h-auto -ml-2" />
          <p className="mt-4 text-[15px] leading-relaxed">{s.site_tagline}.</p>
          <p className="font-urdu text-gota text-lg mt-4 leading-[2.2] text-left" lang="ur" dir="rtl">آپ کی خوشی، ہر فون تک</p>
        </div>
        <div>
          <p className="text-paper font-semibold mb-4">Invitations</p>
          <ul className="grid gap-2.5 text-[15px]">
            <li><Link href="/invitations/nikah" className="hover:text-paper">Nikkah cards</Link></li>
            <li><Link href="/invitations/mehndi" className="hover:text-paper">Mehndi cards</Link></li>
            <li><Link href="/invitations/baraat" className="hover:text-paper">Baraat cards</Link></li>
            <li><Link href="/invitations/walima" className="hover:text-paper">Walima cards</Link></li>
            <li><Link href="/invitations/birthday" className="hover:text-paper">Birthday invitations</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-paper font-semibold mb-4">Company</p>
          <ul className="grid gap-2.5 text-[15px]">
            <li><Link href="/about" className="hover:text-paper">About</Link></li>
            <li><Link href="/pricing" className="hover:text-paper">Pricing</Link></li>
            <li><Link href="/faq" className="hover:text-paper">Questions</Link></li>
            <li><Link href="/terms" className="hover:text-paper">Terms and refunds</Link></li>
            <li><Link href="/privacy" className="hover:text-paper">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-paper font-semibold mb-4">Talk to us</p>
          <ul className="grid gap-2.5 text-[15px]">
            <li><a href={waLink(s.whatsapp, "Hi, I have a question about wedding invitations")} target="_blank" rel="noreferrer" className="hover:text-paper">WhatsApp</a></li>
            <li><a href={`mailto:${s.support_email}`} className="hover:text-paper break-all">{s.support_email}</a></li>
            {s.instagram && <li><a href={s.instagram} target="_blank" rel="noreferrer" className="hover:text-paper">Instagram</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1200px] px-5 py-6 text-sm flex flex-wrap justify-between gap-3 text-paper/55">
          <p>© {new Date().getFullYear()} {s.site_name}</p>
          <p>Made in Pakistan for families everywhere</p>
        </div>
      </div>
    </footer>
  );
}
