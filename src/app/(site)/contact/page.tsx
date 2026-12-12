import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

export const metadata = { title: "Contact" };

export default function Contact() {
  const s = getSettings();
  return (
    <div className="mx-auto max-w-[900px] px-5 pt-14 pb-24">
      <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.02]">Talk to us</h1>
      <p className="text-ink-soft text-lg mt-4 max-w-[54ch]">For a custom design, help with set-up, or a question before you buy. WhatsApp is fastest; we reply within the hour during the day.</p>
      <div className="grid sm:grid-cols-2 gap-5 mt-10">
        <a href={waLink(s.whatsapp, "Hi, I would like to ask about a wedding invitation")} target="_blank" rel="noreferrer" className="panel p-7 hover:ring-2 hover:ring-[#1FAF5A]/50 transition">
          <p className="font-display text-3xl">WhatsApp</p>
          <p className="text-ink-soft mt-2">+{s.whatsapp}</p>
        </a>
        <a href={`mailto:${s.support_email}`} className="panel p-7 hover:ring-2 hover:ring-anaar/40 transition">
          <p className="font-display text-3xl">Email</p>
          <p className="text-ink-soft mt-2 break-all">{s.support_email}</p>
        </a>
      </div>
      <div className="panel p-7 mt-5">
        <p className="font-display text-3xl">Custom designs</p>
        <p className="text-ink-soft mt-2 max-w-[60ch]">Send us your wedding colours, the outfit palette, a monogram or a reference you love. We draw a card just for you, starting from Rs {Number(s.custom_from_pkr).toLocaleString("en-PK")} (${s.custom_from_usd} from abroad).</p>
      </div>
    </div>
  );
}
