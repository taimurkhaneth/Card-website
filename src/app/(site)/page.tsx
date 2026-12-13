import Link from "next/link";
import { listTemplates } from "@/lib/repo";
import { OCCASIONS, type OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";
import { Hero, OccasionTiles, StyleRail, WhatsAppMock } from "@/components/site/HomeShowcase";
import { DesignCard } from "@/components/site/DesignCard";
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

export default function Home() {
  const templates = listTemplates({ activeOnly: true });
  const by = (slug: string, fallback = 0) => templates.find(t => t.slug === slug) ?? templates[fallback];
  const featured = templates.filter(t => t.featured).slice(0, 8);

  const tiles = OCCASIONS.map(o => ({ o, t: by(o.preview) })).filter(x => x.t);
  const groups = Object.entries(
    templates.reduce<Record<string, TemplateRow[]>>((acc, t) => { (acc[t.category] ||= []).push(t); return acc; }, {}),
  ).map(([name, list]) => ({
    name, count: list.length, t: list.find(x => x.featured) ?? list[0],
    line: STYLE_LINES[name]?.line ?? `${list.length} designs`, occasion: STYLE_LINES[name]?.occasion ?? ("wedding" as OccasionKey),
  }));

  return (
    <>
      <Hero left={by("haramain")} center={by("rasm")} right={by("confetti-party")} />

      {/* Browse by occasion */}
      <section id="occasions" className="scroll-mt-20 border-t border-gota/30">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-end mb-14">
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] max-w-[14ch]">One studio, every celebration</h2>
            <p className="text-ink-soft text-lg max-w-[46ch] lg:justify-self-end">Every design works for any occasion. These are the same invitations you can try, each shown with wording for a different celebration.</p>
          </div>
          <OccasionTiles items={tiles} />
        </div>
      </section>

      {/* Styles */}
      <section className="bg-kohl text-paper overflow-hidden">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display text-[40px] sm:text-[52px] leading-[1.02]">Find your style</h2>
              <p className="text-paper/70 text-lg mt-3 max-w-[48ch]">Each family of designs has its own opening, ornament and colour. Pick the one that feels like your day.</p>
            </div>
            <Link href="/designs" className="btn border border-gota/60 text-paper hover:bg-white/5">See every design</Link>
          </div>
          <StyleRail groups={groups} />
        </div>
      </section>

      {/* Featured designs */}
      <section>
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-[40px] sm:text-[52px] leading-[1.02]">Featured invitations</h2>
              <p className="text-ink-soft text-lg mt-3 max-w-[50ch]">Every one is a working invitation, not a picture of one. Open it and tap through it the way your guests will.</p>
            </div>
            <Link href="/designs" className="btn btn-ghost">All {templates.length} designs</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-12">
            {featured.map(t => <DesignCard key={t.id} t={t} showPrice={false} />)}
          </div>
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

      {/* How it works: a real sequence */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto max-w-[1240px] px-5 py-20 lg:py-28">
          <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.02] max-w-[16ch]">From first idea to every phone in the family</h2>
          <ol className="mt-14 grid md:grid-cols-5 gap-8 md:gap-6">
            {[
              ["Choose a design", "Browse by occasion or style and open any design live."],
              ["Add your details", "Names, functions, venues, wording in English or Urdu, music and a photo."],
              ["Preview it", "See the finished invitation on a phone before you pay anything."],
              ["Activate", "Pay once by bank, JazzCash or Easypaisa, or request a link from abroad."],
              ["Share it", "One link for groups, a link per function, or a personal link for every guest."],
            ].map(([h, d], i) => (
              <li key={h} className="relative pt-6 border-t border-kohl/20">
                <span className="font-display text-[52px] leading-none text-gota">{i + 1}</span>
                <p className="text-lg font-semibold mt-3">{h}</p>
                <p className="text-ink-soft text-[15px] mt-1.5 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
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
