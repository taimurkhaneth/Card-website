import Link from "next/link";
import { getSettings } from "@/lib/repo";
import { LogoFull } from "./Logo";
import { waLink } from "@/lib/format";
import { OCCASIONS } from "@/lib/occasions";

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
          <p className="text-paper font-semibold mb-4">Occasions</p>
          <ul className="grid gap-2.5 text-[15px]">
            {OCCASIONS.map(o => <li key={o.key}><Link href={`/invitations/${o.key}`} className="hover:text-paper">{o.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-paper font-semibold mb-4">Company</p>
          <ul className="grid gap-2.5 text-[15px]">
            <li><Link href="/about" className="hover:text-paper">About</Link></li>
            <li><Link href="/designs" className="hover:text-paper">All invitations</Link></li>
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
          <p>Digital invitations for every occasion</p>
        </div>
      </div>
    </footer>
  );
}
