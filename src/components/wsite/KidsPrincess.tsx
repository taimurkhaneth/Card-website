"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import type { SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, useMusic } from "./WeddingSite";
import { Footer, PartyFacts, ReplyBody, replyBy, rnd, seatsLine, sound, SoundButton, turning, useInView, useOpening, useProgress } from "./kids";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cinzel/500.css";
import "./princess.css";

/** A storybook on the table. A tap opens the cover, and the first line of the story appears. */
function Opening({ site, onOpen, onDone }: { site: Site; onOpen: () => void; onDone: () => void }) {
  const A = site.art!;
  const [stage, setStage] = useState<"closed" | "open" | "leave">("closed");
  const open = () => {
    if (stage !== "closed") return;
    onOpen(); setStage("open");
    setTimeout(() => setStage("leave"), 4200);
    setTimeout(onDone, 5100);
  };
  return (
    <div className={`kp-open ${stage}`}>
      <div className="kp-open-stage">
        <img loading="lazy" decoding="async" src={A.open} alt="" className="kp-open-pages" draggable={false} />
        <div className="kp-open-words" aria-live="polite">
          <p className="kp-open-left">Once upon a time…</p>
          <p className="kp-open-right">there lived a little princess called <span>{site.kid!.name}</span></p>
        </div>
        <button className="kp-cover" onClick={open} aria-label={`Open the storybook of ${site.kid!.name}`}>
          <img loading="lazy" decoding="async" src={A.cover} alt="" draggable={false} />
          <span className="kp-cover-text">
            <span className="kp-cover-of">The story of</span>
            <span className="kp-cover-name">{site.kid!.name}</span>
          </span>
        </button>
      </div>
      <p className="kp-open-hint">Tap to open the book</p>
    </div>
  );
}

function Sparkles({ n = 18, seed = 1 }: { n?: number; seed?: number }) {
  return (
    <div className="kp-sparkles" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ left: `${(rnd(i, seed) * 96 + 2).toFixed(2)}%`, top: `${(rnd(i, seed + 1) * 90 + 5).toFixed(2)}%`, animationDelay: `${(-rnd(i, seed + 2) * 4).toFixed(2)}s`, animationDuration: `${(2.4 + rnd(i, seed + 3) * 2.6).toFixed(2)}s`, ["--s" as string]: `${(4 + rnd(i, seed + 4) * 7).toFixed(2)}px` }} />
      ))}
    </div>
  );
}

/** The pumpkin carriage rolls along the road as the guest scrolls. */
function Carriage({ site, family }: { site: Site; family?: SiteFamily }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref);
  const k = Math.min(1, Math.max(0, (p - .12) / .4));
  const ease = 1 - Math.pow(1 - k, 3);
  return (
    <section ref={ref} className="kp-road">
      <p className="kp-kicker">{family ? `A carriage is on its way for the ${family.name}` : "Your carriage is on its way"}</p>
      <div className="kp-road-track">
        <span className="kp-trail" style={{ transform: `scaleX(${ease})` }} aria-hidden />
        <img loading="lazy" decoding="async" src={site.art!.carriage} alt="A pumpkin carriage" className="kp-carriage" style={{ transform: `translateX(${(ease - 1) * 115}%)` }} />
      </div>
      <p className="kp-body">to take you to the royal birthday ball.</p>
    </section>
  );
}

function Doves({ site }: { site: Site }) {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, margin: "-25% 0px" });
  return (
    <section ref={ref} className={`kp-doves ${on ? "on" : ""}`}>
      <img loading="lazy" decoding="async" src={site.art!.doves} alt="Two doves carrying a ribbon" className="kp-doves-img" />
      <div className="kp-medal" aria-hidden><span>{site.kid!.age}</span></div>
      <p className="kp-doves-line">{site.kid!.name} {turning(site)}</p>
    </section>
  );
}

/** The clock strikes twelve, and the reply opens. */
function Midnight({ site, family, replies, events }: { site: Site; family?: SiteFamily; replies: SiteReply[]; events: Site["events"] }) {
  const [state, setState] = useState<"wait" | "spin" | "struck">(replies.length ? "struck" : "wait");
  const strike = () => {
    if (state !== "wait") return;
    setState("spin");
    setTimeout(() => { sound.chime(); setState("struck"); }, 2600);
  };
  const by = replyBy(site);
  const spun = state !== "wait";
  return (
    <section className={`kp-night ${state}`} id="reply">
      <figure className="kp-tower"><img src={site.art!.tower} alt="The castle clock tower at night" loading="lazy" /></figure>
      <div className="kp-night-text">
        <h2 className="kp-h2">Please reply before the clock strikes twelve</h2>
        {by && <p className="kp-by">Kindly reply by {by}</p>}
      </div>
      <button className="kp-clock" onClick={strike} disabled={state !== "wait"} aria-label="Tap the clock to reply">
        <img loading="lazy" decoding="async" src={site.art!.clock} alt="" draggable={false} />
        <svg viewBox="-50 -50 100 100" aria-hidden>
          <g className="kp-hand kp-hour" style={{ transform: `rotate(${spun ? 360 : 292.5}deg)` }}>
            <path d="M0 6 L-2.2 0 L-1 -12 L0 -21 L1 -12 L2.2 0 Z" />
            <circle cy="-14" r="2.6" fill="none" strokeWidth="1.1" />
          </g>
          <g className="kp-hand kp-min" style={{ transform: `rotate(${spun ? 1080 : 270}deg)` }}>
            <path d="M0 8 L-1.6 0 L-.7 -20 L0 -30 L.7 -20 L1.6 0 Z" />
            <path d="M0 -27 l-2.4 -3 l2.4 -3 l2.4 3 Z" />
          </g>
          <circle r="3" className="kp-pin" />
        </svg>
        <span className="kp-clock-glow" aria-hidden />
      </button>
      {state === "wait" && <p className="kp-hint">Tap the clock</p>}
      {state === "struck" && (
        <div className="kp-card kp-reply">
          <ReplyBody site={site} family={family} events={events} replies={replies} cls="kp" />
        </div>
      )}
    </section>
  );
}

export default function KidsPrincess({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const A = site.art!, K = site.kid!;
  const events = site.events, e = events[0];
  const [opening, done] = useOpening(`kp-in-${site.slug}`);
  const music = useMusic(site.music);

  return (
    <div className="kp">
      <div className="kp-blur" style={{ backgroundImage: `url(${A.castle})` }} aria-hidden />
      {opening && <Opening site={site} onOpen={() => music.play()} onDone={done} />}

      <main className="kp-col">
        <section className="kp-hero">
          <div className="kp-hero-img"><img loading="lazy" decoding="async" src={A.castle} alt="A white castle with blue spires on a hill" /></div>
          <span className="kp-sweep" aria-hidden />
          <Sparkles n={16} seed={3} />
          <div className="kp-hero-text">
            <p className="kp-once">Once upon a time…</p>
            <h1 className="kp-name">{K.name}</h1>
            <p className="kp-turning">{turning(site)}</p>
            <p className="kp-urdu" lang="ur">{K.urdu}</p>
            <p className="kp-date">{dayLine(e)}</p>
          </div>
          <a href="#kp-invite" className="kp-cue">Scroll<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
        </section>

        <Carriage site={site} family={family} />
        <Doves site={site} />

        <section className="kp-scroll" id="kp-invite" style={{ backgroundImage: `url(${A.parchment})` }}>
          <div className="kp-scroll-in">
            {family && <p className="kp-dear">Dear {family.name},</p>}
            <p className="kp-hosts">{K.hosts}</p>
            <p className="kp-body">request the pleasure of your company at the royal birthday ball of their daughter</p>
            <p className="kp-scroll-name">{K.name}</p>
            <p className="kp-body">who {turning(site)}</p>
            {K.welcome && <p className="kp-welcome">{K.welcome}</p>}
            {family && <p className="kp-seats">{seatsLine(family)}</p>}
          </div>
        </section>

        <section className="kp-ball">
          <figure className="kp-ball-img">
            <img src={A.princess} alt="A little princess in a lavender gown walking towards the castle" loading="lazy" />
            <figcaption className="kp-ball-text">
              <span className="kp-kicker">You are invited to</span>
              <span className="kp-ball-title">the royal birthday ball</span>
            </figcaption>
            <Sparkles n={10} seed={8} />
          </figure>
          <div className="kp-card">
            <PartyFacts site={site} e={e} cls="kp" />
            <Countdown to={at(e)} label="Until the ball" />
          </div>
        </section>

        <Midnight site={site} family={family} replies={replies} events={events} />

        <section className="kp-end">
          <img src={A.slipper} alt="A glass slipper on a blue velvet cushion" className="kp-slipper" loading="lazy" />
          <p className="kp-ever">…and they all lived happily ever after.</p>
          <p className="kp-the-end">The End</p>
          <Footer site={site} cls="kp" />
        </section>
      </main>

      <SoundButton music={music} cls="kp" />
    </div>
  );
}
