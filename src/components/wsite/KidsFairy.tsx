"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, timeLine, useMusic } from "./WeddingSite";
import { Footer, ReplyBody, replyBy, rnd, seatsLine, sound, SoundButton, turning, useInView, useOpening, useReduced } from "./kids";
import "@fontsource/gluten/600.css";
import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "./fairy.css";

const HINTS = ["Knock to visit the fairies", "Knock again…", "One more knock!"];

/** A tiny door in a tree. Three knocks open it, and the guest flies in through the light. */
function Opening({ site, onFirst, onDone }: { site: Site; onFirst: () => void; onDone: () => void }) {
  const A = site.art!;
  const [knocks, setKnocks] = useState(0);
  const [shake, setShake] = useState(0);
  const knock = () => {
    if (knocks >= 3) return;
    if (knocks === 0) onFirst();
    sound.knock(); setShake(s => s + 1);
    const n = knocks + 1; setKnocks(n);
    if (n === 3) { setTimeout(sound.sparkle, 350); setTimeout(onDone, 3300); }
  };
  const stage = knocks >= 3 ? "open" : "closed";
  return (
    <div className={`kf-open ${stage}`}>
      <button className="kf-open-stage" onClick={knock} aria-label={HINTS[Math.min(knocks, 2)]}>
        <img loading="lazy" decoding="async" src={A.door} alt="" draggable={false} key={`d${shake}`} className={shake ? "kf-knocked" : ""} />
        <img loading="lazy" decoding="async" src={A.doorOpen} alt="" draggable={false} className="kf-door-open" />
        <span className="kf-door-glow" aria-hidden />
        <span className="kf-knock-ring" aria-hidden />
        <span className="kf-burst" aria-hidden>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 16.4}deg`, ["--d" as string]: `${(60 + rnd(i, 4) * 90).toFixed(2)}px`, animationDelay: `${(rnd(i, 5) * .3).toFixed(2)}s` }} />)}</span>
      </button>
      <p className="kf-open-hint" aria-live="polite">{knocks < 3 ? HINTS[knocks] : "Welcome, little fairy"}</p>
      <p className="kf-open-dots" aria-hidden>{[0, 1, 2].map(i => <span key={i} className={i < knocks ? "on" : ""} />)}</p>
    </div>
  );
}

/** Glowing fireflies that wander, and gather where the guest's finger is. */
function Fireflies() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReduced();
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const g = cv.getContext("2d"); if (!g) return;
    let w = 0, h = 0, raf = 0, last = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => { w = window.innerWidth; h = window.innerHeight; cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const flies = Array.from({ length: reduced ? 10 : 26 }, (_, i) => ({ x: rnd(i, 1) * w, y: rnd(i, 2) * h, vx: 0, vy: 0, ph: rnd(i, 3) * 6.28, sp: .6 + rnd(i, 4) * .8, r: 1.6 + rnd(i, 5) * 1.8 }));
    const finger = { x: 0, y: 0, t: -1e9 };
    const move = (e: PointerEvent) => { finger.x = e.clientX; finger.y = e.clientY; finger.t = performance.now(); };
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 30) return; last = t;
      g.clearRect(0, 0, w, h);
      const near = t - finger.t < 2500;
      flies.forEach((f, i) => {
        if (!reduced) {
          f.ph += .02 * f.sp;
          let ax = Math.cos(f.ph * 1.3 + i) * .04, ay = Math.sin(f.ph) * .04;
          if (near) { const dx = finger.x - f.x, dy = finger.y - f.y, d = Math.hypot(dx, dy) + 1; const k = Math.min(.5, 60 / d) * .06; ax += dx / d * k * 6 + Math.cos(i + t / 400) * .08; ay += dy / d * k * 6 + Math.sin(i + t / 500) * .08; }
          f.vx = (f.vx + ax) * .96; f.vy = (f.vy + ay) * .96;
          f.x += f.vx; f.y += f.vy;
          if (f.x < -20) f.x = w + 20; if (f.x > w + 20) f.x = -20; if (f.y < -20) f.y = h + 20; if (f.y > h + 20) f.y = -20;
        }
        const a = .45 + .55 * Math.abs(Math.sin(f.ph * 2 + i));
        const grd = g.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 6);
        grd.addColorStop(0, `rgba(255, 252, 225, ${a})`); grd.addColorStop(.18, `rgba(255, 226, 110, ${a * .85})`); grd.addColorStop(.45, `rgba(246, 190, 70, ${a * .3})`); grd.addColorStop(1, "rgba(240, 180, 60, 0)");
        g.fillStyle = grd; g.beginPath(); g.arc(f.x, f.y, f.r * 6, 0, 6.29); g.fill();
      });
    };
    raf = requestAnimationFrame(draw);
    window.addEventListener("pointermove", move, { passive: true }); window.addEventListener("pointerdown", move, { passive: true }); window.addEventListener("resize", size);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", move); window.removeEventListener("resize", size); };
  }, [reduced]);
  return <canvas ref={ref} className="kf-flies" aria-hidden />;
}

function Butterflies({ site }: { site: Site }) {
  const A = site.art!;
  return (
    <div className="kf-butterflies" aria-hidden>
      {[A.fly1, A.fly2, A.fly3].map((src, i) => (
        <span key={i} className={`kf-bf kf-bf${i + 1}`}><img loading="lazy" decoding="async" src={src} alt="" /></span>
      ))}
    </div>
  );
}

/** The name written in sparkle, one letter at a time. */
function SparkleName({ name }: { name: string }) {
  return (
    <h1 className="kf-name" aria-label={name}>
      {name.split("").map((c, i) => <span key={i} aria-hidden style={{ animationDelay: `${.4 + i * .14}s` }}>{c}</span>)}
    </h1>
  );
}

/** Where the stops sit on the mushroom-trail picture, in % of its width and height. */
const STOPS: [number, number][] = [[32, 20], [68, 36], [30, 52], [72, 71]];

function TrailStop({ i, label, value, extra }: { i: number; label: string; value: string; extra?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, margin: "-30% 0px -30% 0px" });
  const [x, y] = STOPS[i];
  return (
    <div ref={ref} className={`kf-stop ${lit ? "lit" : ""} ${x > 50 ? "right" : "left"}`} style={{ left: `${x}%`, top: `${y}%` }}>
      <span className="kf-stop-glow" aria-hidden />
      <div className="kf-stop-card">
        <p className="kf-stop-label">{label}</p>
        <p className="kf-stop-value">{value}</p>
        {extra && <p className="kf-stop-extra">{extra}</p>}
      </div>
    </div>
  );
}

function Trail({ site, e }: { site: Site; e: SiteEvent }) {
  const end = e.end ? timeLine({ ...e, time: e.end }) : "";
  return (
    <section className="kf-trail-sec">
      <h2 className="kf-h2">Follow the mushroom trail</h2>
      <p className="kf-body">Each toadstool lights up as you reach it.</p>
      <div className="kf-trail" style={{ backgroundImage: `url(${site.art!.trail})` }}>
        <TrailStop i={0} label="When" value={dayLine(e)} />
        <TrailStop i={1} label="Time" value={end ? `${timeLine(e)} to ${end}` : timeLine(e)} />
        <TrailStop i={2} label="Where" value={e.venue} extra={e.city} />
        <TrailStop i={3} label="Dress-up" value={e.dress} />
      </div>
      {site.kid?.note && <p className="kf-note"><span>Good to know:</span> {site.kid.note}</p>}
      <div className="kf-actions">
        <button className="kf-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="kf-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="kf-small">Directions will be added once the venue is confirmed.</p>}
      </div>
    </section>
  );
}

/** Tap to blow the dandelion: the seeds float away and the age appears. */
function Wish({ site, e }: { site: Site; e: SiteEvent }) {
  const A = site.art!, K = site.kid!;
  const [blown, setBlown] = useState(false);
  const seeds = useMemo(() => Array.from({ length: 28 }, (_, i) => ({ x: (rnd(i, 7) - .5) * 60, y: (rnd(i, 8) - .5) * 60, dx: 80 + rnd(i, 9) * 260, dy: -(120 + rnd(i, 10) * 320), r: (rnd(i, 11) - .5) * 160, d: rnd(i, 12) * .5, t: 2.4 + rnd(i, 13) * 1.8 })), []);
  const blow = () => { if (blown) return; setBlown(true); sound.sparkle(); };
  return (
    <section className={`kf-wish ${blown ? "blown" : ""}`}>
      <h2 className="kf-h2">Make a wish</h2>
      <button className="kf-dandelion" onClick={blow} disabled={blown} aria-label="Tap to blow the dandelion">
        <img loading="lazy" decoding="async" src={A.dandelion} alt="" className="kf-dan-full" draggable={false} />
        <img loading="lazy" decoding="async" src={A.dandelionBare} alt="" className="kf-dan-bare" draggable={false} />
        <span className="kf-seeds" aria-hidden>
          {seeds.map((s, i) => (
            <svg key={i} viewBox="-10 -14 20 28" style={{ left: `calc(50% + ${(s.x).toFixed(2)}px)`, top: `calc(36% + ${(s.y).toFixed(2)}px)`, ["--dx" as string]: `${(s.dx).toFixed(2)}px`, ["--dy" as string]: `${(s.dy).toFixed(2)}px`, ["--r" as string]: `${(s.r).toFixed(2)}deg`, animationDelay: `${(s.d).toFixed(2)}s`, animationDuration: `${(s.t).toFixed(2)}s` }}>
              <path d="M0 12 V-4 M0 -4 L-7 -11 M0 -4 L-3 -13 M0 -4 L0 -14 M0 -4 L3 -13 M0 -4 L7 -11 M0 -4 L-8 -7 M0 -4 L8 -7" />
            </svg>
          ))}
        </span>
      </button>
      {!blown && <p className="kf-hint">Tap to blow</p>}
      <div className="kf-age" aria-hidden={!blown}>
        <span className="kf-age-n">{K.age}</span>
        <p className="kf-age-line">{K.name} {turning(site)}</p>
        <Countdown to={at(e)} label="Until the party" />
      </div>
    </section>
  );
}

function Bloom({ site, family, replies, events }: { site: Site; family?: SiteFamily; replies: SiteReply[]; events: SiteEvent[] }) {
  const A = site.art!;
  const [open, setOpen] = useState(replies.length > 0);
  const by = replyBy(site);
  return (
    <section className={`kf-reply ${open ? "open" : ""}`} id="reply">
      <h2 className="kf-h2">Will you join us?</h2>
      {by && <p className="kf-by">Kindly reply by {by}</p>}
      <button className="kf-flower" onClick={() => { if (!open) { setOpen(true); sound.sparkle(); } }} disabled={open} aria-label="Tap the flower to reply">
        <img loading="lazy" decoding="async" src={A.bud} alt="" className="kf-bud" draggable={false} />
        <img loading="lazy" decoding="async" src={A.bloom} alt="" className="kf-bloom" draggable={false} />
      </button>
      {!open && <p className="kf-hint">Tap the flower</p>}
      {open && <div className="kf-card kf-form-card"><ReplyBody site={site} family={family} events={events} replies={replies} cls="kf" /></div>}
    </section>
  );
}

function Goodbye({ site }: { site: Site }) {
  const ref = useRef<HTMLElement>(null);
  const on = useInView(ref, { once: true, margin: "-30% 0px" });
  return (
    <section ref={ref} className={`kf-bye ${on ? "on" : ""}`}>
      <div className="kf-bye-img">
        <img loading="lazy" decoding="async" src={site.art!.door} alt="" />
        <img loading="lazy" decoding="async" src={site.art!.doorOpen} alt="The fairy door glowing in the tree" className="kf-bye-open" />
      </div>
      <p className="kf-bye-line">See you in the garden!</p>
    </section>
  );
}

export default function KidsFairy({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const A = site.art!, K = site.kid!;
  const events = site.events, e = events[0];
  const [opening, done] = useOpening(`kf-in-${site.slug}`);
  const music = useMusic(site.music);

  return (
    <div className="kf" style={{ ["--paper" as string]: `url(${A.paper})` }}>
      <div className="kf-blur" style={{ backgroundImage: `url(${A.garden})` }} aria-hidden />
      {opening && <Opening site={site} onFirst={() => music.play()} onDone={done} />}
      <Fireflies />
      <Butterflies site={site} />

      <main className="kf-col">
        <section className="kf-hero">
          <img loading="lazy" decoding="async" src={A.garden} alt="An enchanted fairy garden with giant flowers and a little bridge" className="kf-hero-img" />
          <div className="kf-hero-text">
            <p className="kf-kicker">Welcome to the fairy garden</p>
            <SparkleName name={K.name} />
            <p className="kf-turning">{turning(site)}</p>
            <p className="kf-urdu" lang="ur">{K.urdu}</p>
            <p className="kf-date">{dayLine(e)}</p>
          </div>
          <a href="#kf-invite" className="kf-cue">Scroll<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
        </section>

        <section className="kf-card kf-welcome" id="kf-invite">
          {family && <p className="kf-dear">Dear {family.name},</p>}
          <p className="kf-body"><strong>{K.hosts}</strong> invite you to a fairy garden party for their daughter</p>
          <p className="kf-welcome-name">{K.name}</p>
          <p className="kf-body">who {turning(site)}.</p>
          {K.welcome && <p className="kf-welcome-line">{K.welcome}</p>}
          {family && <p className="kf-seats">{seatsLine(family)}</p>}
        </section>

        <Trail site={site} e={e} />
        <Wish site={site} e={e} />

        <section className="kf-fairy">
          <img src={A.fairy} alt="A little fairy with a lantern among giant flowers" loading="lazy" />
          <p className="kf-fairy-line">The fairies are getting ready…</p>
        </section>

        <Bloom site={site} family={family} replies={replies} events={events} />
        <Goodbye site={site} />
        <Footer site={site} cls="kf" />
      </main>

      <SoundButton music={music} cls="kf" />
    </div>
  );
}
