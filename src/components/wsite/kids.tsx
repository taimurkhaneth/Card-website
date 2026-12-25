"use client";
/* Shared pieces for the children's birthday websites. */
import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { ordinal } from "@/lib/sites/names";
import { at, dayLine, downloadIcs, Rsvp, timeLine } from "./WeddingSite";

export const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** True while the element is on screen (or once, if `once`). */
export function useInView(ref: RefObject<Element | null>, { once = false, margin = "0px" } = {}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { setOn(e.isIntersecting); if (once && e.isIntersecting) io.disconnect(); }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, margin]);
  return on;
}

/** How far an element has travelled through the screen: 0 as it enters at the bottom, 1 as it leaves at the top. */
export function useProgress(ref: RefObject<Element | null>) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0; const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref]);
  return p;
}

/** Openings already played on this page load. A fresh visit or reload plays the opening again;
    switching language (which redraws the page) does not. */
const opened = new Set<string>();
export const seenOpening = (key: string) => opened.has(key);
export const markOpening = (key: string) => { opened.add(key); };

/** The opening screen: shown on every visit, and the page does not scroll behind it. */
export function useOpening(key: string) {
  const [open, setOpen] = useState(true);
  useEffect(() => { if (seenOpening(key)) setOpen(false); }, [key]);
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [open]);
  const done = () => { setOpen(false); markOpening(key); };
  return [open, done] as const;
}

/** Small sounds made in the browser, so there is nothing extra to download. */
let ctx: AudioContext | null = null;
/* Tap sound effects are switched off: the user asked for no extra sounds, only the song. */
const SFX = false;
function audio() {
  if (!SFX) return null;
  try { ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)(); return ctx; } catch { return null; }
}
function tone(freq: number, start: number, dur: number, vol: number, type: OscillatorType = "sine") {
  const c = audio(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + start;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
}
/** A short burst of filtered noise: water, static, a match. */
function noise(dur: number, type: BiquadFilterType, freq: number, vol: number, start = 0) {
  const c = audio(); if (!c) return;
  const n = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.min(1, i / 600) * Math.pow(1 - i / n, 1.6);
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = type; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f).connect(g).connect(c.destination); s.start(c.currentTime + start);
}
export const sound = {
  /** Fountains springing up: a few soft splashes. */
  splash: () => { noise(1.4, "bandpass", 1400, .5); noise(1.1, "highpass", 3000, .25, .18); noise(.9, "bandpass", 900, .3, .4); },
  /** An old radio between stations. */
  static: () => { noise(1.3, "bandpass", 2400, .32); tone(620, .9, .5, .05, "sine"); },
  /** A match striking and a flame catching. */
  flame: () => { noise(.25, "highpass", 2500, .5); noise(1.2, "lowpass", 500, .35, .15); },
  /** A metal clasp unlocking. */
  click: () => { tone(2400, 0, .06, .18, "square"); tone(1600, .07, .08, .14, "square"); },
  /** A needle pulling thread. */
  thread: () => { noise(.35, "bandpass", 5200, .18); },
  /** A clock striking: a few soft bell notes. */
  chime: () => [0, .55, 1.1].forEach((s, i) => { tone([659, 523, 784][i], s, 1.6, .16); tone([659, 523, 784][i] * 2.01, s, .8, .05); }),
  /** A knock on a small wooden door. */
  knock: () => { tone(190, 0, .12, .5, "triangle"); tone(120, 0, .09, .35, "sine"); },
  /** A little rising sparkle. */
  sparkle: () => [1318, 1568, 1976, 2637].forEach((f, i) => tone(f, i * .07, .5, .06)),
  /** A control-panel beep. */
  beep: () => { tone(880, 0, .12, .12, "square"); tone(1320, .14, .18, .1, "square"); },
  /** A little dinosaur roar: a low growl that rises. */
  roar: () => { const c = audio(); if (!c) return; const t = c.currentTime;
    [0, 1].forEach(k => { const o = c.createOscillator(), g = c.createGain(); o.type = k ? "square" : "sawtooth";
      o.frequency.setValueAtTime(90 + k * 4, t); o.frequency.linearRampToValueAtTime(170 + k * 6, t + .35); o.frequency.linearRampToValueAtTime(70, t + .9);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + 1);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + 1.05); }); },
  /** A rocket rumble. */
  rumble: () => { const c = audio(); if (!c) return; const t = c.currentTime, n = c.sampleRate * 2.4, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.min(1, i / 8000) * (1 - i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = "lowpass"; f.frequency.value = 260; g.gain.value = .5;
    s.connect(f).connect(g).connect(c.destination); s.start(t); },
  /** A bubble pop. */
  pop: () => { const c = audio(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(1300, t + .09); g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.0001, t + .14);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + .16); },
};

/** Date, time, place and dress-up for the party, with calendar and directions. */
export function PartyFacts({ site, e, cls }: { site: Site; e: SiteEvent; cls: string }) {
  const end = e.end ? at({ ...e, time: e.end }) : null;
  return (
    <div className={`${cls}-facts-wrap`}>
      <dl className={`${cls}-facts`}>
        <div><dt>When</dt><dd>{dayLine(e)}</dd></div>
        <div><dt>Time</dt><dd>{timeLine(e)}{end && <> to {timeLine({ ...e, time: e.end! })}</>}</dd></div>
        <div><dt>Where</dt><dd>{e.venue}, {e.city}</dd></div>
        <div><dt>Dress-up</dt><dd>{e.dress}</dd></div>
        {site.kid?.note && <div><dt>Good to know</dt><dd>{site.kid.note}</dd></div>}
      </dl>
      <div className={`${cls}-actions`}>
        <button className={`${cls}-btn`} onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className={`${cls}-btn`} href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className={`${cls}-small`}>Directions will be added once the venue is confirmed.</p>}
      </div>
    </div>
  );
}

/** The reply form for an invited family, or sample links on the public page. */
export function ReplyBody({ site, family, events, replies, cls }: { site: Site; family?: SiteFamily; events: SiteEvent[]; replies: SiteReply[]; cls: string }) {
  if (family) return (
    <div className={`${cls}-form`}>
      <p className="ws-body">Please let us know, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
      <Rsvp site={site} family={family} events={events} initial={replies} />
    </div>
  );
  const samples = site.sample ? [site.families[0], site.families[2], site.families[6]].filter(Boolean) : [];
  return (
    <div className={`${cls}-form`}>
      <p className="ws-body">Each invited family replies from their own link, which shows the seats kept for them.</p>
      {samples.length > 0 && (
        <div className="ws-samples">
          <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
          <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.seats} seats</span></Link></li>)}</ul>
        </div>
      )}
    </div>
  );
}

export function replyBy(site: Site) {
  return site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long" });
}

export const childWord = (site: Site) => (site.kid?.son ? "son" : "daughter");
export function turning(site: Site) { return site.kid?.aqiqah ? "" : `is turning ${NUM[site.kid!.age] ?? site.kid!.age}`; }
export function birthdayOf(site: Site) { return `${site.kid!.name}'s ${ordinal(site.kid!.age)} birthday`; }

export function Footer({ site, cls, children }: { site: Site; cls: string; children?: React.ReactNode }) {
  return (
    <footer className={`${cls}-foot`}>
      {children}
      {site.closing && <p className={`${cls}-closing`}>{site.closing}</p>}
      <p className={`${cls}-small`}>With love, {site.kid!.hosts}</p>
      {site.sample && <p className={`${cls}-small`}>Sample Dawatnama. All names, families, dates and venues are fictional.</p>}
      <Link href="/designs?f=sample" className={`${cls}-made`}>A Noor-e-Rasm {site.kid?.aqiqah ? "Aqiqah" : "birthday"} Dawatnama</Link>
    </footer>
  );
}

export function SoundButton({ music, cls }: { music: { on: boolean; toggle: () => void }; cls: string }) {
  return (
    <button className={`${cls}-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
      <span>{music.on ? "Pause music" : "Play music"}</span>
    </button>
  );
}

/** Seats line for the welcome card. */
export function seatsLine(family: SiteFamily) {
  return `We have kept ${NUM[family.seats] ?? family.seats} ${family.seats === 1 ? "seat" : "seats"} for you.`;
}

/** Stable pseudo-random numbers, the same on the server and in the browser. */
export const rnd = (i: number, n: number) => { const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280; return Math.round((x - Math.floor(x)) * 1e4) / 1e4; };

export function useReduced() {
  const [r, setR] = useState(false);
  useEffect(() => { setR(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return r;
}

export function useLatest<T>(v: T) { const r = useRef(v); r.current = v; return r; }
