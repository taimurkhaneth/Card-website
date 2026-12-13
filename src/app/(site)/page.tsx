import Link from "next/link";
import { listTemplates } from "@/lib/repo";
import { OCCASIONS, type OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";
import { OccasionTiles, StyleRail, WhatsAppMock } from "@/components/site/HomeShowcase";
import { HeroWall, OccasionRibbon, OneCardStory, type WallCard } from "@/components/site/HomeHero";
import { BlossomSprig, SectionTitle, StepIcon } from "@/components/site/Ornaments";
import { currentTheme } from "@/lib/theme";
import { RoyaleHome } from "@/components/site/royale/RoyaleHome";
import { FaqList, FAQS } from "@/components/site/Faq";

const STYLE_LINES: Record<string, { line: string; occasion: OccasionKey }> = {
  Signature: { line: "Pearl, aubergine and champagne gold", occasion: "wedding" },
  Islamic: { line: "Arches, jaali and calm colour", occasion: "eid" },
  Luxury: { line: "Velvet curtains and gold filigree", occasion: "wedding" },
  Classic: { line: "Painted florals on soft paper", occasion: "wedding" },
  Mehndi: { line: "Marigold strings and bright colour", occasion: "wedding" },
  Modern: { line: "Big type and nothing extra", occasion: "anniversary" },
  Film: { line: "Your photo, opened like a film", occasion: "wedding" },
  Birthday: { line: "Gift boxes, balloons and confetti", occasion: "birthday" },
};

export default async function Home() {
  const templates = listTemplates({ activeOnly: true });
  const by = (slug: string, fallback = 0) => templates.find(t => t.slug === slug) ?? templates[fallback];

  const tiles = OCCASIONS.map(o => ({ o, t: by(o.preview) })).filter(x => x.t);
  const groups = Object.entries(
    templates.reduce<Record<string, TemplateRow[]>>((acc, t) => { (acc[t.category] ||= []).push(t); return acc; }, {}),
  ).map(([name, list]) => ({
    name, count: list.length, t: list.find(x => x.featured) ?? list[0],
    line: STYLE_LINES[name]?.line ?? `${list.length} designs`, occasion: STYLE_LINES[name]?.occasion ?? ("wedding" as OccasionKey),
  }));

  if ((await currentTheme()) === "royale") {
    return <RoyaleHome find={slug => templates.find(t => t.slug === slug)} total={templates.length} groups={groups} />;
  }

  const pick = (pairs: [string, OccasionKey][]): WallCard[] =>
    pairs.map(([slug, o]) => ({ t: templates.find(t => t.slug === slug)!, o })).filter(x => x.t);
  const wall = [
    pick([["rasm", "wedding"], ["little-prince", "birthday"], ["noor-e-mehrab", "milad"], ["gul-e-lala", "baby"], ["shahi-darbar", "wedding"]]),
    pick([["confetti-party", "celebration"], ["aubergine-darbar", "wedding"], ["haramain", "eid"], ["noor", "corporate"], ["genda-raat", "wedding"]]),
    pick([["gulnar", "wedding"], ["safed-mehrab", "aqiqah"], ["sada", "anniversary"], ["neelam", "milad"], ["dholki-nights", "wedding"]]),
  ];
  const storyDesigns = Object.fromEntries(
    ([["wedding", "aubergine-darbar"], ["birthday", "little-prince"], ["milad", "noor-e-mehrab"], ["eid", "haramain"], ["baby", "gul-e-lala"], ["corporate", "noor"]] as [OccasionKey, string][])
      .map(([o, slug]) => [o, templates.find(t => t.slug === slug)]).filter(([, t]) => t),
  );

  return (
    <>
      <HeroWall cols={wall} />
      <OccasionRibbon />

      {/* Explore by occasion */}
      <section id="occasions" className="scroll-mt-20 relative">
        <div className="mx-auto max-w-[1180px] px-5 pt-20 pb-14 lg:pt-24">
          <SectionTitle>Explore by occasion</SectionTitle>
          <p className="text-ink-soft text-lg text-center mt-4 max-w-[52ch] mx-auto">Every design works for any occasion. Each window below is a real invitation, worded for that celebration.</p>
          <div className="mt-12"><OccasionTiles items={tiles} /></div>
        </div>
        <div className="border-y border-gota/30 bg-rose/50">
          <div className="mx-auto max-w-[1180px] px-5 py-8 grid sm:grid-cols-3 gap-6 sm:divide-x divide-gota/40">
            {[
              ["instant", "Instant and paperless", "Create it and share it the same day"],
              ["palette", "Fully personalised", "Your names, functions, wording, music and photo"],
              ["share", "Share on WhatsApp", "A preview with your names when the link is shared"],
            ].map(([i, h, d]) => (
              <div key={h} className="flex items-center gap-4 sm:justify-center sm:px-4">
                <StepIcon name={i} className="w-9 h-9 text-gota shrink-0" />
                <div><p className="font-display text-[21px] leading-tight">{h}</p><p className="text-[14.5px] text-ink-soft mt-0.5">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OneCardStory designs={storyDesigns} />

      {/* Art styles */}
      <section className="relative overflow-hidden">
        <BlossomSprig className="pointer-events-none absolute -right-14 top-0 w-[280px] opacity-70 -scale-x-100" />
        <div className="relative mx-auto max-w-[1280px] px-5 py-20 lg:py-24">
          <SectionTitle>Choose an art style</SectionTitle>
          <p className="text-ink-soft text-lg text-center mt-4 max-w-[50ch] mx-auto">Royal courts, painted florals, sacred arches, bold modern type, bright party colours. Each style has its own opening and ornament.</p>
          <div className="mt-12"><StyleRail groups={groups} /></div>
          <div className="text-center mt-8"><Link href="/designs" className="btn btn-ghost">See all {templates.length} designs</Link></div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-20 px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-kohl text-paper px-6 py-14 lg:py-16 shadow-[0_40px_80px_-40px_rgba(84,38,63,.8)]">
          <BlossomSprig className="pointer-events-none absolute -right-10 -top-8 w-[240px] opacity-80 -scale-x-100" />
          <div aria-hidden className="pointer-events-none absolute inset-3 rounded-[22px] border border-gota/35" />
          <SectionTitle light>How it works</SectionTitle>
          <ol className="relative mt-12 grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-4 max-w-[1080px] mx-auto">
            {[
              ["browse", "Choose a design", "Browse by occasion or style and open any design live"],
              ["personalise", "Personalise it", "Names, functions, venues, Urdu or English, music and a photo"],
              ["preview", "Preview it", "See it on a phone before you pay anything"],
              ["activate", "Activate", "Pay once by bank, JazzCash or Easypaisa"],
              ["share", "Share on WhatsApp", "One link for groups or a personal link for each guest"],
            ].map(([i, h, d], n, all) => (
              <li key={h} className={`relative text-center px-2 ${n === all.length - 1 ? "col-span-2 md:col-span-1" : ""}`}>
                <span className="mx-auto w-[72px] h-[72px] rounded-[20px] bg-paper text-kohl grid place-items-center shadow-[0_10px_24px_-10px_rgba(0,0,0,.5)] ring-1 ring-gota/60">
                  <StepIcon name={i} />
                </span>
                {n < all.length - 1 && (
                  <svg viewBox="0 0 40 12" className="hidden md:block absolute top-[30px] -right-[22px] w-10 text-gota" aria-hidden><path d="M2 6h32M29 1.5 34 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                )}
                <p className="font-display text-[21px] leading-tight mt-4">{h}</p>
                <p className="text-[14px] text-paper/70 mt-1.5 leading-snug max-w-[22ch] mx-auto">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Live demo */}
      <section id="live-demo" className="scroll-mt-20 bg-rose/60 border-y border-gota/30">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28 grid lg:grid-cols-[minmax(0,400px)_1fr] gap-14 items-center">
          <div className="order-2 lg:order-1 mx-auto w-full max-w-[380px]">
            <div className="phone">
              <div className="phone-screen h-[min(720px,80vh)]">
                <iframe src="/demo/rasm?embed=1" title="Live demo of the Rasm invitation" className="w-full h-full border-0 bg-paper" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] max-w-[14ch]">Open it the way your guests will</h2>
            <p className="text-ink-soft text-lg mt-5 max-w-[48ch]">This is the real Rasm invitation, running live. Tap the doors to open it, then scroll.</p>
            <ul className="mt-9 grid sm:grid-cols-2 gap-x-10 gap-y-5 max-w-[620px]">
              {[
                ["An opening to remember", "Doors, curtains, an envelope or a gift box, depending on the design"],
                ["Every function", "Date, time, venue and dress code for each part of the celebration"],
                ["Directions and calendar", "One tap to Google Maps, one tap to add it to their phone"],
                ["Countdown", "Days, hours and minutes to the first function"],
                ["Replies", "Guests say who is coming and to which functions"],
                ["Wishes and duas", "A wall of messages from family that you keep"],
              ].map(([h, d]) => (
                <li key={h} className="border-t border-gota/50 pt-3">
                  <p className="font-semibold">{h}</p>
                  <p className="text-ink-soft text-[15px] mt-1 leading-relaxed">{d}</p>
                </li>
              ))}
            </ul>
            <Link href="/designs" className="btn btn-primary mt-10">Try a design with your details</Link>
          </div>
        </div>
      </section>

      {/* WhatsApp */}
      <section className="bg-white/50 border-y border-gota/30">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28 grid lg:grid-cols-[1fr_minmax(0,380px)] gap-14 items-center">
          <div>
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] max-w-[13ch]">Made to be shared on WhatsApp</h2>
            <p className="text-ink-soft text-lg mt-5 max-w-[48ch]">Shared links show a preview of your invitation with your names. Guests need no app and no account; it opens on any phone.</p>
            <div className="mt-10 grid gap-6 max-w-[560px]">
              {[
                ["One link for family groups", "Everyone sees every function."],
                ["A link for each function", "Send only the Walima to colleagues, or only the Mehndi to friends."],
                ["A personal link for every guest", "Their name on the invitation, their functions, their seats. One tap sends it with your message, and you see when it is opened."],
              ].map(([h, d]) => (
                <div key={h} className="grid grid-cols-[28px_1fr] gap-4">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 mt-0.5 text-gota" aria-hidden><path d="M4 12.5 9 17.5 20 6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div><p className="font-semibold">{h}</p><p className="text-ink-soft text-[15px] mt-1 leading-relaxed">{d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <WhatsAppMock t={by("rasm")} />
        </div>
      </section>

      {/* What you get */}
      <section>
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28">
          <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] max-w-[15ch]">More than a beautiful card</h2>
          <p className="text-ink-soft text-lg mt-5 max-w-[56ch]">All of this comes with every invitation today. Personal guest links and per-function headcounts come with the guest list plan.</p>
          <div className="mt-14 grid md:grid-cols-3 gap-x-12">
            {[
              ["Try before you pay", "Build your whole invitation with your real details and only pay when you are ready to send it."],
              ["Know who is coming", "Replies counted per function, so the caterer gets a number for the Mehndi and another for the Walima."],
              ["See who opened it", "Every personal link shows whether it has been opened, so you know whom to remind."],
              ["Seats held per family", "Each family's invitation shows how many seats you have kept for them."],
              ["Fix it after sending", "Change a time or a spelling once. Every link already sent shows the update."],
              ["A wishes wall to keep", "Family and friends leave messages and duas on the invitation; you choose what shows."],
              ["Urdu done properly", "Real Nastaliq, right to left, alongside English."],
              ["A QR code for elders", "Print it on a few paper cards for those who prefer one in hand."],
              ["Any occasion", "Weddings, birthdays, Eid, Aqiqah, baby showers, anniversaries and company events."],
            ].map(([h, d]) => (
              <div key={h} className="py-6 border-t border-gota/40">
                <p className="text-xl font-semibold">{h}</p>
                <p className="text-ink-soft mt-1.5 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gota/30">
        <div className="mx-auto max-w-[900px] px-5 py-20 lg:py-28">
          <h2 className="font-display text-[40px] sm:text-[52px] leading-[1.02] mb-10">Questions</h2>
          <FaqList items={FAQS.slice(0, 5)} />
          <Link href="/faq" className="inline-block mt-8 text-kohl font-medium underline decoration-gota underline-offset-4 hover:decoration-kohl">All questions</Link>
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-blush text-kohl">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-24 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="font-urdu text-3xl text-kohl/80 leading-[2.3] text-left" lang="ur" dir="rtl">نورِ رسم</p>
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] mt-1 max-w-[18ch]">Let&rsquo;s make an invitation worth remembering</h2>
          </div>
          <Link href="/designs" className="btn btn-primary text-lg px-8 py-4">Explore invitations</Link>
        </div>
      </section>
    </>
  );
}
