import Link from "next/link";
import { notFound } from "next/navigation";
import { getSettings, listTemplates, templateBySlug } from "@/lib/repo";
import { money, waLink } from "@/lib/format";
import { DesignPreview } from "@/components/site/DesignPreview";
import { DesignOrderBar } from "@/components/site/DesignOrderBar";

const BASE = (process.env.SITE_URL || "https://noorerasm.com").replace(/\/$/, "");
import { ArchCard } from "@/components/site/ArchCard";
import { OCCASION_BY_KEY, isOccasion, occasionForTemplate } from "@/lib/occasions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} invitation` : "Design", description: t?.description };
}

export default async function DesignPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ o?: string }> }) {
  const [{ slug }, { o }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const pool = listTemplates({ activeOnly: true }).filter(x => x.id !== t.id);
  const others = [...pool.filter(x => x.art && x.kind === t.kind && x.category === t.category), ...pool.filter(x => x.art && x.kind === t.kind && x.category !== t.category), ...pool.filter(x => x.kind === t.kind && !x.art)].slice(0, 4);
  const occ = isOccasion(o) ? o : occasionForTemplate(t);
  const fn = t.occasion || OCCASION_BY_KEY[occ].label;
  const st = getSettings();
  const animated = t.format === "animated";
  const kindLabel = animated ? "Animated card" : "Picture card";
  const kindAbout = animated ? "An animated card opens like a little film: it moves, plays music and has buttons for directions and replies." : "A picture card is one beautiful still card with your details on it, that plays music when opened.";
  const gets = animated
    ? [`This ${fn.toLowerCase()} design with your names, date and venue`, "Moves and plays music when your guests open it", "Directions, add to calendar and RSVP buttons", "One link to share on WhatsApp", "English or Urdu wording", "Ready in about 2 days"]
    : [`This ${fn.toLowerCase()} design with your names, date and venue`, "Plays music when your guests open it", "One link to share on WhatsApp, and the picture to post", "English or Urdu wording", "Ready in about 1 day"];

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-24">
        <nav className="text-[13px] text-[#4E5E4A] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <Link href="/designs" className="hover:underline">Invitations</Link> <span aria-hidden>/</span> <span aria-current="page">{t.name}</span>
        </nav>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          <div className="lg:sticky lg:top-24">
            <DesignPreview t={t} occasion={occ} />
            <p className="text-center text-sm text-ink-soft mt-4">This is the real card. Tap it and scroll it, just like your guests will.</p>
          </div>
          <div>
            <p className="text-[13px] tracking-[.14em] text-[#4E5E4A]">{`${fn} · ${kindLabel}`.toUpperCase()}</p>
            <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.02] mt-2 text-balance">{t.name}</h1>
            <p className="text-[17px] mt-3 max-w-[52ch] leading-relaxed text-[#3E4D3A]">{t.description}</p>

            <div className="mt-6 flex items-baseline gap-3 flex-wrap">
              <p className="text-[34px] font-semibold leading-none">{money(t.pricePkr, "PKR")}</p>
              {t.comparePkr ? <s className="text-ink-soft text-lg">{money(t.comparePkr, "PKR")}</s> : null}
              <p className="text-ink-soft text-[15px] w-full">{money(t.priceUsd, "USD")} from abroad · one payment</p>
            </div>

            <div className="mt-6 grid gap-3 sm:max-w-[440px]">
              <Link href={`/order/${t.slug}`} className="btn btn-primary w-full text-[17px] py-4">Order this design</Link>
              {st.whatsapp && <a href={waLink(st.whatsapp, `Assalam o alaikum! I like the ${t.name} design on Noor-e-Rasm (${BASE}/designs/${t.slug}). Can you tell me more?`)} target="_blank" rel="noreferrer" className="text-[15px] underline text-center">Have a question? Ask us on WhatsApp</a>}
            </div>

            <section className="mt-10 sm:max-w-[520px]" aria-labelledby="what">
              <h2 id="what" className="font-display text-[26px]">What you get</h2>
              <p className="text-ink-soft text-[15px] mt-1">{kindAbout}</p>
              <ul className="mt-4 grid gap-2.5 text-[15.5px]">
                {gets.map(g => <li key={g} className="flex gap-2.5"><span className="text-gota mt-0.5" aria-hidden>✓</span>{g}</li>)}
              </ul>
            </section>

            <section className="mt-10 sm:max-w-[520px]" aria-labelledby="how">
              <h2 id="how" className="font-display text-[26px]">How ordering works</h2>
              <ol className="mt-4 grid gap-3 text-[15.5px]">
                {["Press Order and fill in your name and WhatsApp number.", "WhatsApp opens with your order. We reply with the payment details.", "We add your names, date and venue, and send you a preview to check.", "Your card goes live with its own link, ready to share."].map((x, n) => (
                  <li key={x} className="flex gap-3"><span className="grid place-items-center h-6 w-6 rounded-full bg-[#F1EADC] text-[13px] font-semibold shrink-0">{n + 1}</span>{x}</li>
                ))}
              </ol>
              <p className="text-[14.5px] text-ink-soft mt-5">Want every function on one link, or a personal link for each family? Ask about a <Link href="/designs?k=sample" className="underline">Dawatnama</Link>.</p>
            </section>
          </div>
        </div>
      </div>
      {others.length > 0 && (
        <section className="bg-[#EFE9DC]/60 border-t border-[#E2D8C2]">
          <div className="mx-auto max-w-[1200px] px-5 py-20">
            <p className="font-script text-[40px] text-[#9C7B45] leading-none text-center">You may also love</p>
            <h2 className="font-display text-[34px] mb-10 text-center">More in this style</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-10">{others.map(o => <ArchCard key={o.id} t={o} />)}</div>
          </div>
        </section>
      )}
      <DesignOrderBar slug={t.slug} occ={occ} price={money(t.pricePkr, "PKR")} was={t.comparePkr ? money(t.comparePkr, "PKR") : undefined}
        whatsappHref={st.whatsapp ? waLink(st.whatsapp, `Assalam o alaikum! I like the ${t.name} design on Noor-e-Rasm (${BASE}/designs/${t.slug}). Can you tell me more?`) : undefined} />
    </>
  );
}
