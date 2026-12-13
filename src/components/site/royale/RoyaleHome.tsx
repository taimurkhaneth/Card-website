import Link from "next/link";
import type { TemplateRow } from "@/lib/types";
import type { OccasionKey } from "@/lib/occasions";
import { FaqList, FAQS } from "@/components/site/Faq";
import { StyleRail } from "@/components/site/HomeShowcase";
import { OccasionIcon, StepIcon } from "@/components/site/Ornaments";
import { Cover } from "./Previews";
import { Reveal } from "./Reveal";

type Find = (slug: string) => TemplateRow | undefined;
type StyleGroup = { name: string; line: string; t: TemplateRow; count: number; occasion: OccasionKey };

const WEDDING_LINKS = [
  ["Nikah", "/invitations/nikah"], ["Mehndi", "/invitations/mehndi"], ["Baraat", "/invitations/baraat"],
  ["Walima", "/invitations/walima"], ["Dholki", "/invitations/dholki"], ["Bridal shower", "/invitations/bridal"], ["Wedding packages", "/pricing"],
];

export function RoyaleHome({ find, total, groups }: { find: Find; total: number; groups: StyleGroup[] }) {
  const hero = { phone: find("rasm"), back: find("aubergine-darbar"), side: find("gulnar") };
  const weddings = ["rasm", "aubergine-darbar", "shahi-darbar", "gulnar", "noor-e-mehrab", "genda-raat"].map(find).filter(Boolean) as TemplateRow[];
  const occasions: { key: OccasionKey; title: string; line: string; t?: TemplateRow; href: string }[] = [
    { key: "birthday", title: "Birthdays", line: "First birthdays, milestones and themed parties", t: find("little-prince"), href: "/invitations/birthday" },
    { key: "milad", title: "Islamic occasions", line: "Milad, Eid milan, iftar and Quran khwani", t: find("haramain"), href: "/invitations/milad" },
    { key: "aqiqah", title: "Aqiqah", line: "Welcoming a new baby with family and prayers", t: find("safed-mehrab"), href: "/invitations/aqiqah" },
    { key: "baby", title: "Baby and bridal showers", line: "Soft colours for the days before the big day", t: find("gul-e-lala"), href: "/invitations/baby" },
    { key: "anniversary", title: "Anniversaries and milestones", line: "Silver, gold, graduations and retirements", t: find("sada"), href: "/invitations/anniversary" },
    { key: "corporate", title: "Corporate and private events", line: "Launches, dinners and conferences", t: find("noor"), href: "/invitations/corporate" },
  ];

  return (
    <div className="text-kohl">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(160deg, #F8F5EF 0%, #EFE6F0 30%, #C9B7D1 58%, #80658C 82%, #59416A 100%)" }} />
        <div aria-hidden className="drift absolute -left-[10%] top-[-20%] w-[60%] h-[80%] rounded-full opacity-70" style={{ background: "radial-gradient(closest-side, #FFFFFF 0%, rgba(255,255,255,0) 70%)" }} />
        <div aria-hidden className="drift absolute right-[-8%] bottom-[-10%] w-[55%] h-[70%] rounded-full opacity-60" style={{ background: "radial-gradient(closest-side, #D6B36A55 0%, rgba(214,179,106,0) 70%)", animationDelay: "-9s" }} />

        <div className="relative mx-auto max-w-[1240px] px-5 pt-16 lg:pt-24 pb-36 lg:pb-44 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-8 items-center">
          <div style={{ animation: "rise .9s cubic-bezier(.2,.7,.2,1) both" }}>
            <p className="font-script text-[34px] text-[#80658C] leading-none">Noor-e-Rasm</p>
            <h1 className="font-display text-[46px] sm:text-[62px] lg:text-[72px] leading-[1.04] mt-4 max-w-[13ch]">
              Invitations that begin beautiful stories
            </h1>
            <p className="mt-6 text-[17px] sm:text-[18px] text-ink-soft max-w-[42ch] leading-[1.7]">
              Thoughtfully designed digital invitations for weddings, celebrations and meaningful moments around the world.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/designs" className="btn btn-primary px-7 py-3.5">Explore invitations</Link>
              <a href="#live-demo" className="btn btn-ghost px-7 py-3.5 bg-white/40 backdrop-blur-sm">View a live demo</a>
            </div>
          </div>

          <div className="relative h-[440px] sm:h-[540px] lg:h-[560px]" style={{ animation: "rise 1.1s .15s cubic-bezier(.2,.7,.2,1) both" }}>
            {hero.back && (
              <Link href={`/designs/${hero.back.slug}`} aria-label={`${hero.back.name} invitation`} className="absolute right-[4%] top-0 w-[58%] rounded-[22px] overflow-hidden ring-1 ring-champagne shadow-[0_40px_80px_-40px_rgba(53,33,63,.7)] rotate-[3deg] hover:rotate-[1deg] transition-transform duration-700">
                <Cover t={hero.back} o="wedding" height={700} />
              </Link>
            )}
            {hero.side && (
              <Link href={`/designs/${hero.side.slug}?o=bridal`} aria-label={`${hero.side.name} as a bridal shower invitation`} className="hidden sm:block absolute left-0 bottom-[6%] w-[36%] rounded-[18px] overflow-hidden ring-1 ring-champagne shadow-[0_30px_60px_-34px_rgba(53,33,63,.7)] -rotate-[5deg] hover:-rotate-[3deg] transition-transform duration-700">
                <Cover t={hero.side} o="bridal" height={620} />
              </Link>
            )}
            {hero.phone && (
              <Link href={`/designs/${hero.phone.slug}`} aria-label={`${hero.phone.name} invitation`} className="absolute left-[24%] sm:left-[30%] bottom-0 w-[44%] sm:w-[36%] block">
                <div className="phone !p-2 !rounded-[34px]"><div className="phone-screen !rounded-[26px]"><Cover t={hero.phone} o="wedding" /></div></div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ---------------- Frosted glass panel, over the hero's lower edge ---------------- */}
      <div className="relative z-10 mx-auto max-w-[1080px] px-5 -mt-24 lg:-mt-28">
        <Reveal className="glass rounded-[28px] px-7 py-8 sm:px-12 sm:py-10 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-center">
          <p className="font-urdu text-[34px] leading-[2] text-kohl" lang="ur" dir="rtl">نورِ رسم</p>
          <div>
            <p className="font-display text-[24px] sm:text-[27px] leading-snug">A small studio for invitations people keep</p>
            <p className="text-ink-soft mt-2 leading-relaxed max-w-[56ch]">Choose a design, add your names and functions, and send one link that opens on every phone, with replies, directions and a wall of wishes from family.</p>
          </div>
          <Link href="/designs" className="btn btn-primary px-6 py-3 justify-self-start md:justify-self-end">Start with a design</Link>
        </Reveal>
      </div>

      {/* ---------------- The art of invitation: weddings ---------------- */}
      <section className="bg-paper">
        <div className="mx-auto max-w-[1240px] px-5 pt-24 lg:pt-32 pb-24">
          <Reveal className="text-center max-w-[640px] mx-auto">
            <p className="font-script text-[30px] text-[#80658C] leading-none">the wedding collection</p>
            <h2 className="font-display text-[38px] sm:text-[52px] leading-[1.08] mt-3">Explore the art of invitation</h2>
            <p className="text-ink-soft text-[17px] mt-4 leading-relaxed">From the dholki to the walima, every function in one invitation, each with its own date, venue and link.</p>
          </Reveal>
          <Reveal delay={100} className="mt-9 flex flex-wrap justify-center gap-2">
            {WEDDING_LINKS.map(([l, h]) => (
              <Link key={l} href={h} className="rounded-full border border-champagne bg-white/60 px-4 py-2 text-[14.5px] hover:border-kohl hover:bg-white transition-colors">{l}</Link>
            ))}
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {weddings.map((t, i) => (
              <Reveal key={t.slug} delay={(i % 3) * 90}>
                <article className="group">
                  <Link href={`/designs/${t.slug}`} className="block rounded-[6px] overflow-hidden ring-1 ring-champagne bg-ivory p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-36px_rgba(53,33,63,.6)]">
                    <div className="overflow-hidden rounded-[3px] h-[420px] sm:h-[440px]">
                      <div className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"><Cover t={t} o="wedding" height={780} /></div>
                    </div>
                  </Link>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[12.5px] tracking-[0.08em] text-[#80658C]">{t.category} · Wedding</p>
                      <h3 className="font-display text-[26px] leading-tight mt-1">{t.name}</h3>
                      <p className="text-ink-soft text-[15px] mt-1.5 leading-relaxed">{t.tagline}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-5 text-[15px]">
                    <Link href={`/demo/${t.slug}`} className="inline-flex items-center gap-2 font-semibold hover:text-[#80658C]">
                      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10 8.5v7l5.5-3.5Z" fill="currentColor" /></svg>Live demo
                    </Link>
                    <Link href={`/designs/${t.slug}`} className="underline decoration-champagne decoration-2 underline-offset-[6px] hover:decoration-kohl">View design</Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-16"><Link href="/invitations/wedding" className="btn btn-ghost px-7 py-3">View the wedding collection</Link></Reveal>
        </div>
      </section>

      {/* ---------------- More occasions ---------------- */}
      <section id="occasions" className="scroll-mt-20" style={{ background: "linear-gradient(180deg, #F8F5EF 0%, #EEE7F0 18%, #EEE7F0 82%, #F8F5EF 100%)" }}>
        <div className="mx-auto max-w-[1240px] px-5 py-24 lg:py-28">
          <Reveal className="grid lg:grid-cols-2 gap-6 items-end">
            <div>
              <p className="font-script text-[30px] text-[#80658C] leading-none">beyond the wedding</p>
              <h2 className="font-display text-[38px] sm:text-[52px] leading-[1.08] mt-3 max-w-[14ch]">An invitation for every gathering</h2>
            </div>
            <p className="text-ink-soft text-[17px] leading-relaxed max-w-[46ch] lg:justify-self-end">Each occasion has its own look and its own wording. Open any of them and try it with your details before you pay.</p>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-8 gap-y-12">
            {occasions.filter(o => o.t).map((o, i) => (
              <Reveal key={o.key} delay={(i % 3) * 90}>
                <Link href={o.href} className="group block">
                  <div className="relative overflow-hidden rounded-[6px] ring-1 ring-champagne bg-white h-[260px] sm:h-[380px]">
                    <div className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"><Cover t={o.t!} o={o.key} height={720} /></div>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <OccasionIcon name={o.key} className="w-6 h-6 mt-1 text-[#80658C] shrink-0" />
                    <div>
                      <h3 className="font-display text-[21px] sm:text-[24px] leading-tight">{o.title}</h3>
                      <p className="text-ink-soft text-[14.5px] mt-1 leading-snug">{o.line}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Art styles ---------------- */}
      <section id="collections" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-24">
          <Reveal className="text-center max-w-[620px] mx-auto">
            <p className="font-script text-[30px] text-[#80658C] leading-none">collections</p>
            <h2 className="font-display text-[38px] sm:text-[50px] leading-[1.08] mt-3">Many art styles, one studio</h2>
            <p className="text-ink-soft text-[17px] mt-4 leading-relaxed">Royal courts, painted florals, sacred arches, quiet modern type and bright party colour.</p>
          </Reveal>
          <Reveal delay={100} className="mt-12"><StyleRail groups={groups} /></Reveal>
          <p className="text-center mt-8"><Link href="/designs" className="underline decoration-champagne decoration-2 underline-offset-[6px] hover:decoration-kohl">See all {total} designs</Link></p>
        </div>
      </section>

      {/* ---------------- Live demo (purple) ---------------- */}
      <section id="live-demo" className="scroll-mt-20 relative overflow-hidden text-paper" style={{ background: "linear-gradient(150deg, #59416A 0%, #35213F 70%)" }}>
        <div aria-hidden className="absolute -right-[10%] -top-[30%] w-[60%] h-[120%] rounded-full opacity-40" style={{ background: "radial-gradient(closest-side, #B9A4C2 0%, rgba(185,164,194,0) 70%)" }} />
        <div className="relative mx-auto max-w-[1180px] px-5 py-24 lg:py-28 grid lg:grid-cols-[1fr_minmax(0,380px)] gap-14 items-center">
          <Reveal>
            <p className="font-script text-[30px] text-champagne leading-none">try it now</p>
            <h2 className="font-display text-[38px] sm:text-[52px] leading-[1.08] mt-3 max-w-[14ch]">Open it the way your guests will</h2>
            <p className="text-paper/75 text-[17px] mt-5 max-w-[46ch] leading-relaxed">This is the real Rasm invitation, running live. Tap the doors to open it, then scroll through the functions, the countdown and the reply form.</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4 max-w-[560px] text-[15.5px]">
              {["An opening animation", "Every function with its own map", "Countdown to the day", "Replies counted per function", "A wall of wishes and duas", "English and Urdu"].map(x => (
                <li key={x} className="flex items-center gap-3"><span className="w-1.5 h-1.5 rounded-full bg-gold" />{x}</li>
              ))}
            </ul>
            <Link href="/demo/rasm" className="btn mt-10 px-7 py-3.5 bg-champagne text-kohl hover:bg-[#F1E3C2]">Open the full demo</Link>
          </Reveal>
          <Reveal delay={120} className="mx-auto w-full max-w-[360px]">
            <div className="phone"><div className="phone-screen h-[min(680px,78vh)]">
              <iframe src="/demo/rasm?embed=1" title="Live demo of the Rasm invitation" className="w-full h-full border-0 bg-paper" loading="lazy" />
            </div></div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section id="how" className="scroll-mt-20 bg-paper">
        <div className="mx-auto max-w-[1180px] px-5 py-24 lg:py-28">
          <Reveal className="text-center">
            <p className="font-script text-[30px] text-[#80658C] leading-none">how it works</p>
            <h2 className="font-display text-[38px] sm:text-[50px] leading-[1.08] mt-3">Four steps to every phone</h2>
          </Reveal>
          <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {[
              ["browse", "Choose a design", "Browse by occasion or art style and open any design live."],
              ["personalise", "Personalise it", "Names, functions, venues, wording in English or Urdu, music and a photo."],
              ["preview", "Preview and approve", "See the finished invitation on a phone before you pay anything."],
              ["share", "Receive and share", "Get your link, then send it to groups or to each guest on WhatsApp."],
            ].map(([i, h, d], n) => (
              <Reveal as="li" key={h} delay={n * 90} className="text-center">
                <span className="mx-auto w-16 h-16 rounded-full grid place-items-center text-kohl ring-1 ring-champagne bg-ivory"><StepIcon name={i} className="w-7 h-7" /></span>
                <p className="text-[13px] text-[#80658C] mt-5">Step {n + 1}</p>
                <p className="font-display text-[23px] mt-1">{h}</p>
                <p className="text-ink-soft text-[15px] mt-2 leading-relaxed max-w-[28ch] mx-auto">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Questions ---------------- */}
      <section className="border-t border-champagne/70 bg-paper">
        <div className="mx-auto max-w-[860px] px-5 py-24">
          <Reveal><h2 className="font-display text-[36px] sm:text-[46px] leading-tight mb-10 text-center">Questions</h2></Reveal>
          <FaqList items={FAQS.slice(0, 5)} />
          <p className="text-center mt-8"><Link href="/faq" className="underline decoration-champagne decoration-2 underline-offset-[6px] hover:decoration-kohl">All questions</Link></p>
        </div>
      </section>

      {/* ---------------- Closing ---------------- */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(120deg, #EEE7F0 0%, #D9CBE0 50%, #B9A4C2 100%)" }}>
        <div className="relative mx-auto max-w-[1000px] px-5 py-24 text-center">
          <Reveal>
            <p className="font-script text-[40px] text-[#59416A] leading-none">every occasion</p>
            <h2 className="font-display text-[40px] sm:text-[56px] leading-[1.06] mt-3">deserves a beautiful invitation</h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/designs" className="btn btn-primary px-8 py-4 text-[16px]">Explore invitations</Link>
              <Link href="/contact" className="btn btn-ghost px-8 py-4 text-[16px] bg-white/40">Ask about a custom design</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
