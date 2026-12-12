import Link from "next/link";
import { getSettings, listTemplates } from "@/lib/repo";
import { HeroDemo } from "@/components/site/HeroDemo";
import { DesignCard } from "@/components/site/DesignCard";
import { Pricing } from "@/components/site/Pricing";
import { FaqList, FAQS } from "@/components/site/Faq";

export default function Home() {
  const s = getSettings();
  const templates = listTemplates({ activeOnly: true });
  const heroSlugs = ["noor-e-mehrab", "gulnar", "shahi-darbar", "genda-raat", "noor"];
  const hero = heroSlugs.map(sl => templates.find(t => t.slug === sl)).filter(Boolean) as typeof templates;
  const heroList = hero.length ? hero : templates.filter(t => t.kind === "wedding").slice(0, 4);
  const featured = templates.filter(t => t.featured).slice(0, 6);
  const fromPkr = Math.min(...templates.map(t => t.pricePkr), 99999);
  const fromUsd = Math.min(...templates.map(t => t.priceUsd), 999);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-20 lg:pt-20 lg:pb-28">
          <HeroDemo templates={heroList} />
        </div>
      </section>

      {/* Designs */}
      <section className="bg-white/60 border-y border-[#EADDE0]">
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05]">Designs for every function</h2>
              <p className="text-ink-soft text-lg mt-3 max-w-[52ch]">Each one is a working card, not a picture. Open any of them and tap through it the way your guests will.</p>
            </div>
            <Link href="/designs" className="btn btn-ghost">See all {templates.length} designs</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {featured.map(t => <DesignCard key={t.id} t={t} />)}
          </div>
        </div>
      </section>

      {/* How it works: a real sequence, so it is numbered */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:py-28 grid lg:grid-cols-[.8fr_1.2fr] gap-14">
          <div>
            <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05]">From design to WhatsApp in an evening</h2>
            <p className="text-ink-soft text-lg mt-4 max-w-[42ch]">Most families finish in under an hour. If you would rather not, we fill it in for you.</p>
            <p className="font-urdu text-2xl text-anaar mt-8 leading-[2.4]" lang="ur" dir="rtl">ایک لنک، سب مہمانوں کے لیے</p>
          </div>
          <ol className="grid gap-0">
            {[
              { t: "Pick a design", d: "Open any design and see it with your own names before you spend anything." },
              { t: "Add your functions", d: "Mehndi, Nikkah, Baraat, Walima, Dholki or anything you call it. Dates, venues, map pins, dress codes, contacts." },
              { t: "Add your guests", d: "Optional. Paste your list and each family gets their own link with their name and seats." },
              { t: "Send it on WhatsApp", d: "One link for groups, or a personal link per family. Watch replies arrive in your dashboard." },
            ].map((step, i) => (
              <li key={step.t} className="grid grid-cols-[64px_1fr] gap-5 py-7 border-t border-[#E3D3D6] last:border-b">
                <span className="font-display text-[44px] leading-none text-gota">{i + 1}</span>
                <div>
                  <p className="text-xl font-semibold">{step.t}</p>
                  <p className="text-ink-soft mt-1.5 leading-relaxed">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guest list showcase */}
      <section className="bg-kohl text-paper overflow-hidden">
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05]">Know who is coming, function by function</h2>
            <p className="text-paper/70 text-lg mt-5 max-w-[46ch] leading-relaxed">
              Printed cards never tell you who is coming. Here every family replies from their own card, and you see the count for the Mehndi, the Baraat and the Walima separately, in time to tell the caterer.
            </p>
            <ul className="mt-8 grid gap-4 text-[17px]">
              {[
                "Personal link for each family, with their name on the card",
                "Only the functions you invite them to",
                "Seats held for them, so nobody brings six when you counted two",
                "See who opened their card and who has not replied yet",
              ].map(x => (
                <li key={x} className="flex gap-3"><span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gota shrink-0" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="rounded-[22px] bg-paper text-kohl p-6 shadow-[0_50px_100px_-40px_rgba(0,0,0,.8)]">
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl">Guest replies</p>
                <span className="text-sm text-ink-soft">Updated just now</span>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-5">
                {[{ n: "Mehndi", c: 142, t: 180 }, { n: "Baraat", c: 318, t: 400 }, { n: "Walima", c: 266, t: 350 }].map(f => (
                  <div key={f.n} className="rounded-xl bg-white p-4 ring-1 ring-[#EADDE0]">
                    <p className="text-sm text-ink-soft">{f.n}</p>
                    <p className="font-display text-[34px] leading-none mt-2">{f.c}</p>
                    <div className="h-1.5 rounded-full bg-[#F0E4E6] mt-3 overflow-hidden"><div className="h-full bg-anaar rounded-full" style={{ width: `${(f.c / f.t) * 100}%` }} /></div>
                    <p className="text-xs text-ink-soft mt-1.5">of {f.t} invited</p>
                  </div>
                ))}
              </div>
              <ul className="mt-5 divide-y divide-[#EADDE0] text-[15px]">
                {[
                  { n: "Rehman family", s: "4 seats", r: "Coming", c: "text-mehndi" },
                  { n: "Khala Nasreen", s: "2 seats", r: "Coming", c: "text-mehndi" },
                  { n: "Usman & Hira", s: "2 seats", r: "Opened, no reply", c: "text-ink-soft" },
                  { n: "Chaudhry family", s: "6 seats", r: "Can't make it", c: "text-anaar" },
                ].map(g => (
                  <li key={g.n} className="flex items-center justify-between py-3">
                    <span><span className="font-medium">{g.n}</span> <span className="text-ink-soft ml-2">{g.s}</span></span>
                    <span className={`${g.c} font-medium`}>{g.r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What's in every card */}
      <section>
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:py-28">
          <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05] max-w-[18ch]">Everything a printed card cannot do</h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-16">
            {[
              { t: "One tap to the venue", d: "Each function has a Directions button that opens Google Maps straight at the venue." },
              { t: "In their calendar", d: "Guests add the Baraat to their phone calendar with the time and address already filled in." },
              { t: "A countdown to the day", d: "Days, hours and minutes to the first function, ticking on the card." },
              { t: "Urdu and English", d: "Write your wording in either language. Nastaliq is set properly, right to left." },
              { t: "Your music", d: "Add a nasheed or a song. It starts softly when the guest opens the card." },
              { t: "Fix mistakes after sending", d: "Wrong spelling of Phuppo's name? Change it. Every card already sent is corrected." },
              { t: "A link per function", d: "Send only the Walima to office colleagues and the full card to family." },
              { t: "Kept as a keepsake", d: "The card stays online after the wedding, ready for anyone who wants to look back." },
            ].map(f => (
              <div key={f.t} className="py-6 border-t border-[#E3D3D6]">
                <p className="text-xl font-semibold">{f.t}</p>
                <p className="text-ink-soft mt-1.5 leading-relaxed max-w-[50ch]">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white/60 border-y border-[#EADDE0] scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-5 py-20 lg:py-28">
          <div className="text-center mb-10">
            <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05]">Pay once, no subscription</h2>
            <p className="text-ink-soft text-lg mt-3">Try any design free. Pay when you are ready to send it.</p>
          </div>
          <Pricing fromPkr={fromPkr} fromUsd={fromUsd} guestPkr={+s.guest_plan_pkr} guestUsd={+s.guest_plan_usd} setupPkr={+s.setup_pkr} setupUsd={+s.setup_usd} customPkr={+s.custom_from_pkr} customUsd={+s.custom_from_usd} />
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="mx-auto max-w-[900px] px-5 py-20 lg:py-28">
          <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.05] mb-10">Questions families ask us</h2>
          <FaqList items={FAQS.slice(0, 6)} />
          <Link href="/faq" className="inline-block mt-8 text-anaar font-medium hover:underline">All questions</Link>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-anaar text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="font-urdu text-3xl text-white/85 leading-[2.3] text-left" lang="ur" dir="rtl">شادی مبارک</p>
            <h2 className="font-display text-[38px] sm:text-[52px] leading-[1.05] mt-2 max-w-[20ch]">Your guests are waiting for the card</h2>
          </div>
          <Link href="/designs" className="btn bg-white text-anaar hover:bg-paper text-lg px-8 py-4">Choose your design</Link>
        </div>
      </section>
    </>
  );
}
