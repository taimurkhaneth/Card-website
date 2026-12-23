import { PageHero } from "@/components/site/PageHero";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

export const metadata = { title: "Contact" };

export default function Contact() {
  const s = getSettings();
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Custom design"]]} title="Request a custom design" script="an invitation made only for you" />
    <div className="mx-auto max-w-[900px] px-5 pt-12 pb-24">
      <p className="text-ink-soft text-lg mt-4 max-w-[54ch]">For a custom design, help with set-up, or a question before you buy. {s.whatsapp ? "WhatsApp is the quickest way to reach us." : "Email us, or send us a message on Instagram."}</p>
      <div className="grid sm:grid-cols-2 gap-5 mt-10">
        {s.whatsapp && <a href={waLink(s.whatsapp, "Hi, I would like to ask about an invitation")} target="_blank" rel="noreferrer" className="panel p-7 hover:ring-2 hover:ring-[#1FAF5A]/50 transition">
          <p className="font-display text-3xl">WhatsApp</p>
          <p className="text-ink-soft mt-2">+{s.whatsapp}</p>
        </a>}
        <a href={`mailto:${s.support_email}`} className="panel p-7 hover:ring-2 hover:ring-anaar/40 transition">
          <p className="font-display text-3xl">Email</p>
          <p className="text-ink-soft mt-2 break-all">{s.support_email}</p>
        </a>
        {s.instagram && <a href={s.instagram} target="_blank" rel="noreferrer" className="panel p-7 hover:ring-2 hover:ring-anaar/40 transition">
          <p className="font-display text-3xl">Instagram</p>
          <p className="text-ink-soft mt-2">See our latest designs</p>
        </a>}
        {s.tiktok && <a href={s.tiktok} target="_blank" rel="noreferrer" className="panel p-7 hover:ring-2 hover:ring-anaar/40 transition">
          <p className="font-display text-3xl">TikTok</p>
          <p className="text-ink-soft mt-2">Watch our invitations open</p>
        </a>}
      </div>
      <div className="panel p-7 mt-5">
        <p className="font-display text-3xl">Custom designs</p>
        <p className="text-ink-soft mt-2 max-w-[60ch]">We design for any occasion: weddings, birthdays, Aqiqah, Milad, Eid, anniversaries and more. Choose a card, or a full Dawatnama with a private link for every family. Send us your colours, your theme, a monogram or a reference you love. We will tell you the price and timing before any work starts.</p>
      </div>
    </div>
    </>
  );
}
