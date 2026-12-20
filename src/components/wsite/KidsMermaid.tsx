"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, timeLine, useMusic } from "./WeddingSite";
import { Footer, ReplyBody, replyBy, rnd, seatsLine, sound, SoundButton, turning, useInView, useOpening, useProgress } from "./kids";
import "@fontsource/pacifico/400.css";
import "@fontsource/baloo-2/500.css";
import "@fontsource/baloo-2/700.css";
import "./mermaid.css";

/** A closed shell on the sand. A tap opens it, and a glowing bubble carries the name up. */
function Opening({ site, onOpen, onDone }: { site: Site; onOpen: () => void; onDone: () => void }) {
  const A = site.art!;
  const [stage, setStage] = useState<"closed" | "open" | "leave">("closed");
  const open = () => {
    if (stage !== "closed") return;
    onOpen(); sound.pop(); setStage("open");
    setTimeout(sound.sparkle, 900);
    setTimeout(() => setStage("leave"), 3900);
    setTimeout(onDone, 4800);
  };
  return (
    <div className={`km-open ${stage}`}>
      <button className="km-open-stage" onClick={open} aria-label="Tap to open the shell">
        <img loading="lazy" decoding="async" src={A.shell} alt="" draggable={false} />
        <img loading="lazy" decoding="async" src={A.shellOpen} alt="" draggable={false} className="km-shell-open" />
        <span className="km-orb" aria-hidden><span className="km-orb-name">{site.kid!.name}</span></span>
      </button>
      <p className="km-open-hint">Tap to open the shell</p>
    </div>
  );
}

/** The sea behind the page sinks from the sunny surface to the reef as the guest scrolls. */
function Water({ src }: { src: string }) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0; const img = ref.current; if (!img) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      img.style.transform = `translateY(${-(img.offsetHeight - window.innerHeight) * p}px)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    const t = setInterval(set, 1500); // the page grows as images load
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); clearInterval(t); cancelAnimationFrame(raf); };
  }, []);
  return <div className="km-water" aria-hidden><img loading="lazy" decoding="async" ref={ref} src={src} alt="" /></div>;
}

function Bubbles() {
  return (
    <div className="km-bubbles" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => (
        <i key={i} style={{ left: `${(rnd(i, 21) * 100).toFixed(2)}%`, width: `${(6 + rnd(i, 22) * 18).toFixed(2)}px`, animationDuration: `${(9 + rnd(i, 23) * 12).toFixed(2)}s`, animationDelay: `${(-rnd(i, 24) * 20).toFixed(2)}s`, ["--sway" as string]: `${(6 + rnd(i, 25) * 16).toFixed(2)}px` }} />
      ))}
    </div>
  );
}

/** A sea friend swims in carrying one detail of the party. */
function Friend({ src, alt, from, label, value, extra }: { src: string; alt: string; from: "left" | "right"; label: string; value: string; extra?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const p = useProgress(ref);
  const k = Math.min(1, Math.max(0, (p - .08) / .32));
  const ease = 1 - Math.pow(1 - k, 3);
  const dir = from === "left" ? -1 : 1;
  return (
    <div ref={ref} className={`km-friend ${from}`}>
      <div className="km-swimmer" style={{ transform: `translateX(${dir * (1 - ease) * 120}%)` }}>
        <img loading="lazy" decoding="async" src={src} alt={alt} style={from === "right" ? { transform: "scaleX(-1)" } : undefined} />
      </div>
      <div className="km-sign" style={{ opacity: ease, transform: `translateY(${(1 - ease) * 16}px)` }}>
        <p className="km-sign-label">{label}</p>
        <p className="km-sign-value">{value}</p>
        {extra && <p className="km-sign-extra">{extra}</p>}
      </div>
    </div>
  );
}

function Treasure({ site, e }: { site: Site; e: SiteEvent }) {
  const A = site.art!, K = site.kid!;
  const [open, setOpen] = useState(false);
  return (
    <section className={`km-treasure ${open ? "open" : ""}`}>
      <h2 className="km-h2">A treasure for you</h2>
      <button className="km-chest" onClick={() => { if (!open) { setOpen(true); sound.sparkle(); } }} disabled={open} aria-label="Tap the treasure chest to open it">
        <span className="km-chest-glow" aria-hidden />
        <img loading="lazy" decoding="async" src={A.chest} alt="" className="km-chest-shut" draggable={false} />
        <img loading="lazy" decoding="async" src={A.chestOpen} alt="" className="km-chest-open" draggable={false} />
        <span className="km-coins" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ ["--x" as string]: `${((rnd(i, 31) - .5) * 220).toFixed(2)}px`, ["--y" as string]: `${(-60 - rnd(i, 32) * 140).toFixed(2)}px`, animationDelay: `${(rnd(i, 33) * .4).toFixed(2)}s` }} />)}</span>
      </button>
      {!open && <p className="km-hint">Tap the chest</p>}
      <div className="km-age" aria-hidden={!open}>
        <span className="km-age-n">{K.age}</span>
        <p className="km-age-line">{K.name} {turning(site)}</p>
        <Countdown to={at(e)} label="Until the party" />
      </div>
    </section>
  );
}

function Bottle({ site, family, replies, events }: { site: Site; family?: SiteFamily; replies: SiteReply[]; events: SiteEvent[] }) {
  const [state, setState] = useState<"wait" | "float" | "open">(replies.length ? "open" : "wait");
  const by = replyBy(site);
  const send = () => { if (state !== "wait") return; sound.pop(); setState("float"); setTimeout(() => setState("open"), 1500); };
  return (
    <section className={`km-reply ${state}`} id="reply">
      <h2 className="km-h2">Message in a bottle</h2>
      {by && <p className="km-by">Kindly reply by {by}</p>}
      {state !== "open" && (
        <button className="km-bottle" onClick={send} disabled={state !== "wait"} aria-label="Tap the bottle to reply">
          <img loading="lazy" decoding="async" src={site.art!.bottle} alt="" draggable={false} />
        </button>
      )}
      {state === "wait" && <p className="km-hint">Tap the bottle</p>}
      {state === "open" && <div className="km-card km-form-card"><ReplyBody site={site} family={family} events={events} replies={replies} cls="km" /></div>}
    </section>
  );
}

function Splash({ site }: { site: Site }) {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, margin: "-25% 0px" });
  const e = site.events[0];
  return (
    <section ref={ref} className={`km-reef ${on ? "on" : ""}`}>
      <figure className="km-reef-img">
        <img src={site.art!.reef} alt="A coral reef with a sunken stone arch" loading="lazy" />
        <figcaption>
          <span className="km-reef-title">Come splash with us!</span>
          <span className="km-reef-dress">{e.dress}</span>
        </figcaption>
      </figure>
      {site.kid?.note && <p className="km-note"><span>Good to know:</span> {site.kid.note}</p>}
      <div className="km-actions">
        <button className="km-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="km-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="km-small">Directions will be added once the venue is confirmed.</p>}
      </div>
    </section>
  );
}

export default function KidsMermaid({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const A = site.art!, K = site.kid!;
  const events = site.events, e = events[0];
  const [opening, done] = useOpening(`km-in-${site.slug}`);
  const music = useMusic(site.music);
  const end = e.end ? timeLine({ ...e, time: e.end }) : "";

  return (
    <div className="km">
      <Water src={A.dive} />
      <Bubbles />
      {opening && <Opening site={site} onOpen={() => music.play()} onDone={done} />}

      <main className="km-col">
        <section className="km-hero">
          <p className="km-kicker">You are invited under the sea</p>
          <div className="km-bubble">
            <h1 className="km-name">{K.name}</h1>
            <p className="km-turning">{turning(site)}</p>
            <p className="km-urdu" lang="ur">{K.urdu}</p>
          </div>
          <p className="km-date">{dayLine(e)}</p>
          <a href="#km-invite" className="km-cue">Dive in<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
        </section>

        <section className="km-card km-welcome" id="km-invite">
          {family && <p className="km-dear">Dear {family.name},</p>}
          <p className="km-body"><strong>{K.hosts}</strong> invite you to an under-the-sea party for their daughter</p>
          <p className="km-welcome-name">{K.name}</p>
          <p className="km-body">who {turning(site)}.</p>
          {K.welcome && <p className="km-welcome-line">{K.welcome}</p>}
          {family && <p className="km-seats">{seatsLine(family)}</p>}
        </section>

        <section className="km-friends">
          <h2 className="km-h2">Our sea friends bring the details</h2>
          <Friend src={A.fish} alt="A little pink and aqua fish" from="left" label="When" value={dayLine(e)} />
          <Friend src={A.seahorse} alt="A lilac seahorse" from="right" label="Time" value={end ? `${timeLine(e)} to ${end}` : timeLine(e)} />
          <Friend src={A.turtle} alt="A friendly sea turtle" from="left" label="Where" value={e.venue} extra={e.city} />
        </section>

        <Splash site={site} />
        {A.mermaid && (
          <section className="km-mermaid">
            <img src={A.mermaid} alt="A little mermaid swimming up towards the light" loading="lazy" />
            <p className="km-end-line">Our little mermaid is on her way…</p>
          </section>
        )}
        <Treasure site={site} e={e} />
        <Bottle site={site} family={family} replies={replies} events={events} />

        <section className="km-end">
          <img src={A.shellOpen} alt="An open shell with a pearl on the sand" className="km-end-img" loading="lazy" />
          <p className="km-end-line">See you under the sea!</p>
          <Footer site={site} cls="km" />
        </section>
      </main>

      <SoundButton music={music} cls="km" />
    </div>
  );
}
