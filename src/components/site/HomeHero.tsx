"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import { OCCASIONS, type OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";
import { OccasionIcon } from "./Ornaments";

export type WallCard = { t: TemplateRow; o: OccasionKey };

const WORDS = ["weddings", "birthdays", "Milad", "Eid", "Aqiqah", "baby showers", "anniversaries", "every celebration"];

/* A word that changes every couple of seconds, with a soft slide. */
function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI(n => (n + 1) % WORDS.length), 2300);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-bottom overflow-hidden h-[1.12em] min-w-[6ch]" aria-live="polite">
      {WORDS.map((w, n) => (
        <span key={w} aria-hidden={n !== i}
          className="col-start-1 row-start-1 italic font-medium text-gota whitespace-nowrap transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
          style={{ opacity: n === i ? 1 : 0, transform: `translateY(${n === i ? 0 : n < i ? -70 : 70}%)` }}>
          {w}
        </span>
      ))}
    </span>
  );
}

function WallTile({ c }: { c: WallCard }) {
  const d = useMemo(() => demoData(c.o), [c.o]);
  return (
    <Link href={`/designs/${c.t.slug}?o=${c.o}`} tabIndex={-1} className="block rounded-[20px] overflow-hidden ring-1 ring-gota/40 shadow-[0_24px_50px_-24px_rgba(0,0,0,.7)] hover:ring-gota transition">
      <Scaled height={720}><Invitation mode="cover" template={c.t} content={d.content} events={d.events} /></Scaled>
    </Link>
  );
}

/* A column of invitations drifting slowly, looped seamlessly. */
function Column({ cards, dur, reverse, className = "" }: { cards: WallCard[]; dur: number; reverse?: boolean; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="wall-col flex flex-col gap-4" style={{ animationDuration: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}>
        {[...cards, ...cards].map((c, i) => <div key={i} aria-hidden={i >= cards.length}><WallTile c={c} /></div>)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The first view: aubergine stage, a moving wall of real invitations. */
/* ------------------------------------------------------------------ */
export function HeroWall({ cols }: { cols: WallCard[][] }) {
  return (
    <section className="relative overflow-hidden bg-kohl text-paper">
      <div aria-hidden className="absolute inset-0 opacity-[.5]" style={{ background: "radial-gradient(60% 70% at 20% 30%, #7A3E5C 0%, transparent 70%), radial-gradient(50% 60% at 85% 80%, #3F1B2F 0%, transparent 70%)" }} />
      <div aria-hidden className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'%3E%3Cpath d='M28 4 34 22 52 28 34 34 28 52 22 34 4 28 22 22Z' fill='none' stroke='%23C49A62' stroke-width='1'/%3E%3C/svg%3E\")" }} />

      <div className="mx-auto max-w-[1320px] px-5 grid lg:grid-cols-[1fr_1fr] gap-10 items-center lg:min-h-[min(calc(100svh-76px),860px)]">
        <div className="relative z-10 pt-12 pb-8 lg:py-0" style={{ animation: "rise .9s cubic-bezier(.2,.7,.2,1) both" }}>
          <p className="font-urdu text-gota text-[26px] leading-[2] text-left" lang="ur" dir="rtl">نورِ رسم</p>
          <h1 className="font-display text-[50px] sm:text-[70px] lg:text-[84px] leading-[1.02] tracking-[-0.015em] mt-1">
            Invitations as beautiful as your <RotatingWord />
          </h1>
          <p className="mt-6 text-[18px] sm:text-[19px] text-paper/75 max-w-[44ch] leading-relaxed">
            Royal, floral, playful, modern or calm and sacred. Pick an art style, add your details and send it to every phone in the family.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/designs" className="btn px-7 py-3.5 text-[16px] bg-gota text-kohl hover:bg-[#D4AE7A]">Explore designs</Link>
            <a href="#one-card" className="btn px-7 py-3.5 text-[16px] border border-paper/30 text-paper hover:bg-white/10">See how it works</a>
          </div>
          <div className="mt-10 hidden sm:flex flex-wrap gap-2 max-w-[560px]">
            {OCCASIONS.map(o => (
              <Link key={o.key} href={`/invitations/${o.key}`} className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-white/5 px-3.5 py-1.5 text-[14px] text-paper/90 hover:border-gota hover:text-gota transition-colors">
                <OccasionIcon name={o.key} className="w-4 h-4" />{o.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative h-[440px] sm:h-[520px] -mx-5 lg:mx-0 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50vw] wall-mask">
          <div className="absolute inset-0 grid grid-cols-3 gap-4 px-4 lg:pl-0 lg:pr-6 -rotate-[4deg] scale-[1.1]">
            {cols.map((c, i) => <Column key={i} cards={c} dur={[46, 58, 50][i]} reverse={i === 1} className={i === 1 ? "-mt-24" : ""} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Occasion ribbon: a slow band of occasion names in two scripts.      */
/* ------------------------------------------------------------------ */
const RIBBON = ["Nikkah", "نکاح", "Mehndi", "Birthday", "سالگرہ", "Milad", "میلاد", "Eid Milan", "Aqiqah", "عقیقہ", "Baby shower", "Walima", "ولیمہ", "Anniversary", "Graduation", "Launch night", "Quran khwani"];
export function OccasionRibbon() {
  const row = (
    <div className="flex items-center gap-8 pr-8 shrink-0">
      {RIBBON.map((w, i) => (
        <span key={i} className="flex items-center gap-8">
          <span className={/[؀-ۿ]/.test(w) ? "font-urdu text-[24px] leading-[2.2]" : "font-display text-[28px] italic"}>{w}</span>
          <svg viewBox="0 0 12 12" className="w-3 h-3 text-gota" aria-hidden><path d="M6 0 7.5 4.5 12 6 7.5 7.5 6 12 4.5 7.5 0 6 4.5 4.5Z" fill="currentColor" /></svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className="bg-blush/70 border-y border-gota/40 overflow-hidden py-2" aria-label="Occasions we make invitations for">
      <div className="ribbon flex w-max">{row}{row}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One card, every occasion: a pinned phone that rewords as you scroll. */
/* ------------------------------------------------------------------ */
const STORY: { o: OccasionKey; h: string; d: string }[] = [
  { o: "wedding", h: "A wedding", d: "Every function in one link, a personal invitation for each family, and replies counted per function." },
  { o: "birthday", h: "A birthday", d: "A big age number, party details and replies, so you know how much cake to order." },
  { o: "milad", h: "A Mehfil-e-Milad", d: "Date, time and directions for family and neighbours, with a place for everyone to leave their duas." },
  { o: "eid", h: "Eid Milan", d: "Greet the whole family at once and gather them for dinner, with the address one tap away." },
  { o: "baby", h: "A baby shower", d: "Soft colours, simple wording and a wishes wall the new parents can keep." },
  { o: "corporate", h: "A launch night", d: "A clean invitation with the agenda, venue map, calendar button and a guest list you can export." },
];

export function OneCardStory({ designs }: { designs: Partial<Record<OccasionKey, TemplateRow>> }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="one-card" className="scroll-mt-20 relative">
      <div className="mx-auto max-w-[1180px] px-5 py-20 lg:py-28 grid lg:grid-cols-[1fr_minmax(0,400px)] gap-10 lg:gap-20">
        <div>
          <h2 className="font-display text-[42px] sm:text-[58px] leading-[1.02] max-w-[13ch]">One studio, every reason to gather</h2>
          <p className="text-ink-soft text-lg mt-5 max-w-[46ch]">Every design works for every occasion. Scroll, and watch the same invitation change its words.</p>
          <ol className="mt-10 lg:mt-16">
            {STORY.map((s, i) => (
              <li key={s.o} data-i={i} ref={el => { refs.current[i] = el; }}
                className={`grid grid-cols-[44px_1fr] gap-4 py-8 lg:py-14 border-t border-gota/40 transition-opacity duration-500 ${active === i ? "opacity-100" : "lg:opacity-35"}`}>
                <span className={`w-11 h-11 rounded-full grid place-items-center transition-colors ${active === i ? "bg-kohl text-gota" : "bg-rose text-kohl"}`}><OccasionIcon name={s.o} className="w-5 h-5" /></span>
                <div>
                  <p className="font-display text-[30px] sm:text-[36px] leading-tight">{s.h}</p>
                  <p className="text-ink-soft mt-2 max-w-[44ch] leading-relaxed">{s.d}</p>
                  <Link href={`/invitations/${s.o}`} className="inline-block mt-3 text-[15px] font-medium underline decoration-gota underline-offset-4 hover:decoration-kohl">See designs for this</Link>
                  {designs[s.o] && (
                    <div className="lg:hidden mt-6 w-[220px]"><StoryPhone t={designs[s.o]!} o={s.o} /></div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-[110px]">
            <div className="relative">
              {STORY.map((s, i) => designs[s.o] && (
                <div key={s.o} className="transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)]"
                  style={{ position: i === 0 ? "relative" : "absolute", inset: i === 0 ? undefined : 0, opacity: active === i ? 1 : 0, transform: `translateY(${active === i ? 0 : active > i ? -24 : 24}px) scale(${active === i ? 1 : .97})`, pointerEvents: active === i ? "auto" : "none" }}>
                  <StoryPhone t={designs[s.o]!} o={s.o} />
                </div>
              ))}
            </div>
            <p className="text-center text-[14px] text-ink-soft mt-5">{designs[STORY[active].o]?.name} · shown as {STORY[active].h.toLowerCase()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryPhone({ t, o }: { t: TemplateRow; o: OccasionKey }) {
  const d = useMemo(() => demoData(o), [o]);
  return (
    <Link href={`/designs/${t.slug}?o=${o}`} className="block phone" aria-label={`Open ${t.name}`}>
      <div className="phone-screen"><Scaled height={760}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled></div>
    </Link>
  );
}
