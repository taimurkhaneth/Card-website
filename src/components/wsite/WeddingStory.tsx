"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import type { Look, SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { Ambient } from "@/components/invite/Ambient";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import { cap, NUM, rnd, sound, useInView, useOpening } from "./kids";
import "@fontsource/yeseva-one/400.css";
import "@fontsource/lora/400.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/imperial-script/400.css";
import "@fontsource/petit-formal-script/400.css";
import "@fontsource/rouge-script/400.css";
import "@fontsource/luxurious-script/400.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/lora/600.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/allura/400.css";
import "@fontsource/marcellus/400.css";
import "@fontsource/pacifico/400.css";
import "@fontsource/italianno/400.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/500-italic.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/parisienne/400.css";
import "@fontsource/gilda-display/400.css";
import "@fontsource/alex-brush/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/allura/400.css";
import "./wstory.css";
import "./openfx.css";

export type StoryTheme = "shalimar" | "phulkari" | "radio" | "sheesh" | "album" | "qaleen" | "hala" | "shiraz" | "look";

/** What changes from one wedding theme to the next: words, the opening, and where things sit on the pictures. */
type ThemeText = {
  hint: string; tapLabel: string; kicker: string; eventsTitle: string; eventsSub: (n: number, fam?: string) => string;
  eventTag: (e: SiteEvent, i: number) => string; replyTitle: string; replyHint: string; endLine: string; countLabel: string;
  /** Where the tap target sits on the opening picture, in % of its width and height. */
  spot: [number, number];
};
const THEMES: Record<Exclude<StoryTheme, "look">, ThemeText> = {
  shalimar: {
    hint: "Tap to start the fountains", tapLabel: "Start the fountains", kicker: "Shaadi Mubarak",
    eventsTitle: "Down the garden terraces", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} terraces for the ${f}` : `${cap(NUM[n] ?? String(n))} terraces, one for each celebration`,
    eventTag: (_, i) => `Terrace ${i + 1}`, replyTitle: "Float a diya", replyHint: "Tap the diya to send your reply",
    endLine: "Shaadi Mubarak", countLabel: "Until", spot: [50, 70],
  },
  phulkari: {
    hint: "Run your finger to stitch", tapLabel: "Stitch the cloth", kicker: "Viyah di Mubarak",
    eventsTitle: "Stitched for you", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} patches for the ${f}` : `${cap(NUM[n] ?? String(n))} celebrations, patch by patch`,
    eventTag: (_, i) => `Patch ${i + 1}`, replyTitle: "Tie the knot with us", replyHint: "Tap the cord to send your reply",
    endLine: "Ghar sajj gaya, aap bhi aayein", countLabel: "Until", spot: [50, 50],
  },
  radio: {
    hint: "Turn the dial", tapLabel: "Turn the radio dial", kicker: "This is the shaadi station",
    eventsTitle: "Tonight's programmes", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} programmes for the ${f}` : `${cap(NUM[n] ?? String(n))} programmes on air`,
    eventTag: (e) => `${at(e).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", weekday: "long" })} at ${timeLine(e)}`,
    replyTitle: "Send your dedication", replyHint: "Tap the microphone to go on air",
    endLine: "Thank you for listening", countLabel: "On air in", spot: [49.5, 58],
  },
  sheesh: {
    hint: "Light the candle", tapLabel: "Light the candle", kicker: "Shaadi Mubarak",
    eventsTitle: "In the hall of mirrors", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} evenings for the ${f}` : `${cap(NUM[n] ?? String(n))} evenings, one in each mirror`,
    eventTag: (_, i) => `Mirror ${i + 1}`, replyTitle: "Your place in the hall", replyHint: "Tap your mirror to set it in the wall",
    endLine: "Shaadi Mubarak", countLabel: "Until", spot: [50, 75],
  },
  album: {
    hint: "Open the album", tapLabel: "Open the family album", kicker: "Our family album",
    eventsTitle: "Pages still to be filled", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} pages for the ${f}` : `${cap(NUM[n] ?? String(n))} new pages for our album`,
    eventTag: (_, i) => `Page ${i + 1}`, replyTitle: "Sign our guestbook", replyHint: "Tap the pen to sign",
    endLine: "With love, the families", countLabel: "Until", spot: [74, 44],
  },
  qaleen: {
    hint: "Tap to unroll the carpet", tapLabel: "Unroll the carpet", kicker: "Shaadi Mubarak",
    eventsTitle: "Woven into the carpet", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} panels for the ${f}` : `${cap(NUM[n] ?? String(n))} panels, one for each celebration`,
    eventTag: (_, i) => `Panel ${i + 1}`, replyTitle: "Take your seat", replyHint: "Tap the cushions to take your seat",
    endLine: "Shaadi Mubarak", countLabel: "Until", spot: [50, 50],
  },
  hala: {
    hint: "Tap to spin the lattu", tapLabel: "Spin the lattu", kicker: "Shaadi Mubarak",
    eventsTitle: "Colours of the celebration", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} celebrations for the ${f}` : `${cap(NUM[n] ?? String(n))} celebrations, stripe by stripe`,
    eventTag: (_, i) => `Rang ${i + 1}`, replyTitle: "Give the jhoola a push", replyHint: "Tap the jhoola to send your reply",
    endLine: "Bhali Kare Aaya", countLabel: "Until", spot: [50, 55],
  },
  shiraz: {
    hint: "Tap the window to let the light in", tapLabel: "Let the light in", kicker: "Shaadi Mubarak",
    eventsTitle: "In every window, a celebration", eventsSub: (n, f) => f ? `${cap(NUM[n] ?? String(n))} windows for the ${f}` : `${cap(NUM[n] ?? String(n))} windows of light`,
    eventTag: (_, i) => `Window ${i + 1}`, replyTitle: "Add your light", replyHint: "Tap the window to send your reply",
    endLine: "Shaadi Mubarak", countLabel: "Until", spot: [50, 47],
  },
};

/* ------------------------------------------------------------------ openings */

function Hint({ text }: { text: string }) { return <p className="wy-hint">{text}</p>; }

/** Shalimar: tap and the fountain jets spring up along the water channel, then the camera floats down the garden. */
function Fountains({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const start = () => { if (go) return; setGo(true); sound.splash(); onStart(); setTimeout(onDone, 2900); };
  return (
    <button className={`wy-open wy-fountains ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.shalimar.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.open} alt="" draggable={false} fetchPriority="high" />
        {[.6, .67, .74, .81, .88].map((y, i) => (
          <span key={y} className="wy-jet" style={{ top: `${y * 100}%`, ["--h" as string]: `${(6 + i * 1.6).toFixed(1)}%`, ["--d" as string]: `${i * 90}ms` }} aria-hidden />
        ))}
      </span>
      {!go && <Hint text={THEMES.shalimar.hint} />}
    </button>
  );
}

/** Phulkari: a plain khaddar cloth; wherever the finger runs, the embroidery shows. A short stroke blooms the whole cloth. */
function Stitch({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [bloom, setBloom] = useState(false);
  const st = useRef({ down: false, x: 0, y: 0, dist: 0, started: false, done: false, timer: 0 });
  useEffect(() => {
    const c = cv.current, b = box.current; if (!c || !b) return;
    const img = new Image(); img.src = a.cloth;
    const draw = () => {
      const r = b.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = r.width * dpr; c.height = r.height * dpr;
      const g = c.getContext("2d"); if (!g || !img.complete) return;
      const s = Math.max(c.width / img.width, c.height / img.height), w = img.width * s, h = img.height * s;
      g.globalCompositeOperation = "source-over"; g.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
    };
    img.onload = draw; draw(); window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [a.cloth]);
  const finish = () => {
    const s = st.current; if (s.done) return; s.done = true; clearTimeout(s.timer);
    setBloom(true); sound.sparkle(); setTimeout(onDone, 1700);
  };
  const begin = () => { const s = st.current; if (s.started) return; s.started = true; onStart(); s.timer = window.setTimeout(finish, 1100); };
  const paint = (x: number, y: number) => {
    const c = cv.current, g = c?.getContext("2d"); if (!c || !g) return;
    const r = c.getBoundingClientRect(), k = c.width / r.width, px = (x - r.left) * k, py = (y - r.top) * k, s = st.current;
    g.globalCompositeOperation = "destination-out"; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 46 * k;
    g.beginPath(); g.moveTo(s.down ? s.x : px, s.down ? s.y : py); g.lineTo(px, py); g.stroke();
    if (s.down) s.dist += Math.hypot(px - s.x, py - s.y) / k;
    s.x = px; s.y = py;
    if (s.dist > r.width * .35) finish();
  };
  return (
    <div className={`wy-open wy-stitch ${bloom ? "go" : ""}`}>
      <div ref={box} className="wy-open-pic" role="button" tabIndex={0} aria-label={THEMES.phulkari.tapLabel}
        onClick={() => { begin(); finish(); }} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { begin(); finish(); } }}
        onPointerDown={e => { begin(); sound.thread(); st.current.down = false; paint(e.clientX, e.clientY); st.current.down = true; (e.target as Element).setPointerCapture?.(e.pointerId); }}
        onPointerMove={e => { if (st.current.down) paint(e.clientX, e.clientY); }}
        onPointerUp={() => { st.current.down = false; finish(); }} onPointerCancel={() => { st.current.down = false; finish(); }}>
        <img src={a.embroidered} alt="" draggable={false} fetchPriority="high" />
        <canvas ref={cv} className="wy-cloth" aria-hidden />
      </div>
      {!bloom && <Hint text={THEMES.phulkari.hint} />}
    </div>
  );
}

/** Radio: drag or tap the dial; static crackles, the needle sweeps and the valves glow. */
function Dial({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const [x, y] = THEMES.radio.spot;
  const start = () => { if (go) return; setGo(true); sound.static(); setTimeout(onStart, 900); setTimeout(onDone, 3000); };
  return (
    <button className={`wy-open wy-dial ${go ? "go" : ""}`} onClick={start} onPointerMove={e => { if (e.buttons) start(); }} aria-label={THEMES.radio.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.off} alt="" draggable={false} fetchPriority="high" />
        <img src={a.on} alt="" draggable={false} className="wy-on" />
        <span className="wy-needle-box" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden><span className="wy-needle" /></span>
      </span>
      {!go && <Hint text={THEMES.radio.hint} />}
    </button>
  );
}

/** Sheesh Mahal: tap the candle; the flame catches and light runs across a thousand mirrors. */
function Candle({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const [cx, cy] = THEMES.sheesh.spot;
  const start = () => { if (go) return; setGo(true); sound.flame(); onStart(); setTimeout(() => sound.sparkle(), 700); setTimeout(onDone, 3300); };
  const sparks = Array.from({ length: 70 }, (_, i) => {
    const x = rnd(i, 1) * 100, y = rnd(i, 2) * 72, d = Math.hypot(x - cx, (y - cy) * 1.4);
    return { x, y, d: Math.round(d * 14), s: (2 + rnd(i, 3) * 4).toFixed(1) };
  });
  return (
    <button className={`wy-open wy-candle ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.sheesh.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.hall} alt="" draggable={false} fetchPriority="high" />
        <img src={a.lit} alt="" draggable={false} className="wy-on" />
        <span className="wy-flame" style={{ left: `${cx}%`, top: `${cy - 1.6}%` }} aria-hidden />
        {sparks.map((p, i) => <i key={i} className="wy-spark" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s}px`, height: `${p.s}px`, animationDelay: `${p.d + 500}ms` }} aria-hidden />)}
      </span>
      {!go && <Hint text={THEMES.sheesh.hint} />}
    </button>
  );
}

/** Family album: tap the clasp, it clicks open, and the cover lifts. */
function Album({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const [x, y] = THEMES.album.spot;
  const start = () => { if (go) return; setGo(true); sound.click(); onStart(); setTimeout(onDone, 2600); };
  return (
    <button className={`wy-open wy-clasp ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.album.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.closed} alt="" draggable={false} fetchPriority="high" />
        <img src={a.open} alt="" draggable={false} className="wy-on" />
        {!go && <span className="wy-pulse" style={{ left: `${x}%`, top: `${y}%` }} aria-hidden />}
      </span>
      {!go && <Hint text={THEMES.album.hint} />}
    </button>
  );
}

/** Qaleen: the rolled carpet rolls down the screen and the carpet is laid out behind it. */
function Unroll({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const start = () => { if (go) return; setGo(true); sound.thread(); onStart(); setTimeout(() => sound.sparkle(), 1900); setTimeout(onDone, 3400); };
  return (
    <button className={`wy-open wy-unroll ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.qaleen.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.haveli} alt="" draggable={false} fetchPriority="high" className="wy-under" />
        <img src={a.carpet} alt="" draggable={false} className="wy-laid" />
        <img src={a.rolled} alt="" draggable={false} className="wy-roll" />
      </span>
      {!go && <Hint text={THEMES.qaleen.hint} />}
    </button>
  );
}

/** Rang-e-Hala: tap the lacquered top; it spins up, its stripes blur into colour, and the courtyard brightens. */
function Lattu({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const start = () => { if (go) return; setGo(true); sound.thread(); onStart(); setTimeout(() => sound.sparkle(), 1500); setTimeout(onDone, 3200); };
  return (
    <button className={`wy-open wy-lattu ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.hala.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.night} alt="" draggable={false} fetchPriority="high" />
        <img src={a.court} alt="" draggable={false} className="wy-on" />
        <span className="wy-top-box"><img src={a.lattu} alt="" draggable={false} /></span>
        <span className="wy-swirl" aria-hidden />
      </span>
      {!go && <Hint text={THEMES.hala.hint} />}
    </button>
  );
}

/** Shiraz: a dim room; tap the window and coloured light pours through the glass and across the floor. */
function Light({ a, onStart, onDone }: { a: Record<string, string>; onStart: () => void; onDone: () => void }) {
  const [go, setGo] = useState(false);
  const start = () => { if (go) return; setGo(true); sound.sparkle(); onStart(); setTimeout(onDone, 3300); };
  return (
    <button className={`wy-open wy-light ${go ? "go" : ""}`} onClick={start} aria-label={THEMES.shiraz.tapLabel}>
      <span className="wy-open-pic">
        <img src={a.room} alt="" draggable={false} fetchPriority="high" className="wy-dim" />
        <span className="wy-beams" aria-hidden />
        {!go && <span className="wy-pulse" style={{ left: "50%", top: "47%" }} aria-hidden />}
      </span>
      {!go && <Hint text={THEMES.shiraz.hint} />}
    </button>
  );
}

/** Words for a data-dressed Dawatnama ("look"), shaped like the built-in themes' words. */
function lookText(L: Look): ThemeText {
  const fill = (t: string, n: number, f?: string) => t.replace("{N}", cap(NUM[n] ?? String(n))).replace("{n}", NUM[n] ?? String(n)).replace("{f}", f ?? "");
  return {
    hint: L.open.hint, tapLabel: L.open.label, kicker: L.kicker, eventsTitle: L.eventsTitle,
    eventsSub: (n, f) => f ? fill(L.eventsSub, n, f).replace(/\{for\}/, `for the ${f}`) : fill(L.eventsSub, n).replace(/ ?\{for\}/, ""),
    eventTag: (_, i) => L.eventTag.replace("{i}", String(i + 1)), replyTitle: L.replyTitle, replyHint: L.replyHint,
    endLine: L.endLine, countLabel: "Until", spot: L.open.focus ?? [50, 50],
  };
}
const textOf = (site: Site, kind: StoryTheme) => kind === "look" ? lookText(site.look!) : THEMES[kind];

/** Opening for a data-dressed Dawatnama: a picture with moving pieces; tap, they play, and the view moves in. */
function LookOpening({ a, L, names, onStart, onDone }: { a: Record<string, string>; L: Look; names?: string; onStart: () => void; onDone: () => void }) {
  const O = L.open, [go, setGo] = useState(false);
  const start = () => {
    if (go) return; setGo(true); (sound[O.sound ?? "sparkle"] ?? sound.sparkle)(); onStart();
    setTimeout(onDone, O.kind === "doors" ? 3600 : 3300);
  };
  const [fx, fy] = O.focus ?? [50, 50];
  return (
    <button className={`wy-open wy-lk-open wy-lk-${O.kind} ${go ? "go" : ""}`} onClick={start} aria-label={O.label}
      style={{ ["--fx" as string]: `${fx}%`, ["--fy" as string]: `${fy}%`, ["--z" as string]: String(O.zoom ?? 2.2) } as CSSProperties}>
      <span className="wy-open-pic">
        <img src={a[O.bg]} alt="" draggable={false} fetchPriority="high" className="wy-lk-bg" />
        {O.bg2 && <img src={a[O.bg2]} alt="" draggable={false} className="wy-lk-bg2" />}
        {O.kind === "split" && (
          <span className="wy-lk-split" aria-hidden>
            <span className="wy-lk-half l"><img src={a[O.bg]} alt="" draggable={false} /></span>
            <span className="wy-lk-half r"><img src={a[O.bg]} alt="" draggable={false} /></span>
          </span>
        )}
        {O.kind === "doors" && O.left && O.right && (
          <span className="wy-lk-doors" style={{ aspectRatio: String(O.doorAspect ?? .8) }} aria-hidden>
            <img src={a[O.left]} alt="" draggable={false} className="wy-lk-dl" /><img src={a[O.right]} alt="" draggable={false} className="wy-lk-dr" />
          </span>
        )}
        {O.thread && <svg className="wy-lk-thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path d="M-5 58 C 15 40, 25 70, 40 52 S 65 38, 75 55 S 95 62, 105 46" /></svg>}
        {O.props?.map((p, i) => (
          <span key={i} className="wy-lk-prop" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%` }}>
            <img src={a[p.img]} alt="" draggable={false} className={`lk-idle-${p.idle ?? "none"} lk-go-${p.go ?? "none"}`} style={p.delay ? (["enter", "glide", "bloom"].includes(p.idle ?? "") ? { ["--d" as string]: `${p.delay}s` } : { animationDelay: `${p.delay}s` }) as CSSProperties : undefined} />
          </span>
        ))}
        {O.fx && <span className="wy-lk-ofx" aria-hidden><Ambient theme={O.fx} /></span>}
        {!go && <span className="wy-pulse" style={{ left: `${fx}%`, top: `${fy}%` }} aria-hidden />}
      </span>
      {!go && <Hint text={O.hint} />}
      {!go && names && <span className="wy-lk-opnames" aria-hidden>{names}</span>}
    </button>
  );
}

/* ------------------------------------------------------------------ pieces */

function Reveal({ children, cls = "" }: { children: ReactNode; cls?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return <div ref={ref} className={`wy-reveal ${cls} ${on ? "on" : ""}`}>{children}</div>;
}

function Facts({ site, e }: { site: Site; e: SiteEvent }) {
  return (
    <>
      <dl className="wy-facts">
        <div><dt>Date</dt><dd>{dayLine(e)}</dd></div>
        <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
        <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
        <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
      </dl>
      <div className="wy-actions">
        <button className="wy-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="wy-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wy-small">Directions will be added once the venue is confirmed.</p>}
      </div>
    </>
  );
}

/** One celebration, dressed for the theme: a terrace, a patch, a cassette, a mirror or an album page. */
function EventCard({ site, kind, e, i }: { site: Site; kind: StoryTheme; e: SiteEvent; i: number }) {
  const a = site.art!, T = textOf(site, kind), L = site.look;
  const lk = L ? (Array.isArray(L.ev) ? L.ev[i % L.ev.length] : (L.ev[e.id] ?? Object.values(L.ev)[i % Object.values(L.ev).length])) : undefined;
  const art = kind === "look" ? (lk ? <img src={a[lk]} alt="" className="wy-ev-art wy-lk-ev" /> : null)
    : kind === "shalimar" ? <img src={a.lotus} alt="" className="wy-ev-art wy-lotus" />
    : kind === "phulkari" ? <img src={[a.p1, a.p2, a.p3][i % 3]} alt="" className="wy-ev-art wy-patch" />
    : kind === "radio" ? <span className="wy-cassette"><img src={a.cassette} alt="" /><span className="wy-tape-label">{e.name}</span></span>
    : kind === "album" ? <img src={[a.f1, a.f2, a.f3][i % 3]} alt="" className="wy-ev-art wy-flower" />
    : kind === "qaleen" ? <img src={a.medallion} alt="" className="wy-ev-art wy-medallion" />
    : kind === "hala" ? <img src={[a.topi, a.box, a.rilli][i % 3]} alt="" className="wy-ev-art wy-craft" />
    : kind === "shiraz" ? <img src={a.rose} alt="" className="wy-ev-art wy-rosewin" />
    : null;
  return (
    <Reveal cls={`wy-ev wy-ev-${i % 2 ? "r" : "l"}`}>
      <article className="wy-ev-card" id={`wy-${e.id}`}>
        {art}
        <p className="wy-tag">{T.eventTag(e, i)}</p>
        {e.urdu && <p className="wy-ev-urdu" lang="ur">{e.urdu}</p>}
        <h3 className="wy-ev-name">{e.name}</h3>
        {e.line && <p className="wy-ev-line">{e.line}</p>}
        <Facts site={site} e={e} />
      </article>
    </Reveal>
  );
}

/** The guest's little act before the reply form opens. */
function ReplyGate({ site, kind, onOpen }: { site: Site; kind: StoryTheme; onOpen: () => void }) {
  const a = site.art!, [go, setGo] = useState(false);
  const tap = () => {
    if (go) return; setGo(true);
    ({ shalimar: sound.sparkle, phulkari: sound.thread, radio: sound.beep, sheesh: sound.sparkle, album: sound.thread, qaleen: sound.thread, hala: sound.sparkle, shiraz: sound.sparkle, look: sound.sparkle })[kind]();
    setTimeout(onOpen, kind === "shalimar" ? 2300 : 1500);
  };
  const T = textOf(site, kind), G = site.look?.gate;
  const body = {
    look: G ? <span className={`wy-lk-gate lk-g-${G.anim}`} style={G.bg ? { backgroundImage: `url(${a[G.bg]})` } : undefined}><img src={a[G.img]} alt="" /></span> : null,
    shalimar: <span className="wy-pool" style={{ backgroundImage: `url(${a.pool})` }}><img src={a.diya} alt="" className="wy-diya" /></span>,
    phulkari: <img src={a.cord} alt="" className="wy-cord" />,
    radio: <span className="wy-mic"><span className="wy-onair">ON AIR</span><img src={a.mic} alt="" /></span>,
    sheesh: <span className="wy-wall" style={{ backgroundImage: `url(${a.mirror})` }}><span className="wy-hole" /><img src={a.tile} alt="" className="wy-tile" /></span>,
    qaleen: <span className="wy-majlis" style={{ backgroundImage: `url(${a.garden})` }}><img src={a.cushions} alt="" className="wy-cushions" /></span>,
    hala: <span className="wy-jhoola"><img src={a.swing} alt="" /></span>,
    shiraz: <span className="wy-glasswin"><img src={a.birds} alt="" className="wy-gbirds" /><img src={a.arch} alt="" className="wy-garch" /></span>,
    album: <span className="wy-guestbook"><img src={a.pen} alt="" className="wy-pen" /><svg viewBox="0 0 300 80" className="wy-flourish" aria-hidden><path d="M10 55 C 40 10, 70 10, 80 45 S 120 75, 140 40 S 175 5, 190 40 S 230 70, 290 30" /></svg></span>,
  }[kind];
  return (
    <div className={`wy-gate wy-gate-${kind} ${go ? "go" : ""}`}>
      <button onClick={tap} aria-label={T.replyHint} className="wy-gate-btn">{body}</button>
      <p className="wy-small">{T.replyHint}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export default function WeddingStory({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const kind = site.theme as StoryTheme, T = textOf(site, kind), a = site.art!, L = site.look;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [open, done] = useOpening(`wy-in-${site.slug}`);
  const [form, setForm] = useState(replies.length > 0 || !family);
  const music = useMusic(site.music);
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[9]].filter(Boolean) : [];
  const famShort = family?.name.replace(/^The /, "");
  const Opening = kind === "look" ? null : { shalimar: Fountains, phulkari: Stitch, radio: Dial, sheesh: Candle, album: Album, qaleen: Unroll, hala: Lattu, shiraz: Light }[kind];
  const photos = [a.p1, a.p2, a.p3, a.p4, a.p5].filter(Boolean);

  const hero = {
    look: L ? (
      <section className={`wy-hero wy-lk-hero ${L.hero.dark ? "wy-lk-dark" : ""}`}>
        <div className="wy-lk-pic">
          <img src={a[L.hero.bg]} alt="" aria-hidden />
          {L.fx && <div className="wy-lk-amb" aria-hidden><Ambient theme={L.fx} /></div>}
          <div className={`wy-lk-in ${L.hero.card ? "wy-lk-card" : ""}`} style={{ left: `${L.hero.box[0]}%`, top: `${L.hero.box[1]}%`, right: `${100 - L.hero.box[2]}%`, bottom: `${100 - L.hero.box[3]}%`, ["--nlen" as string]: Math.max(site.groom.length, site.bride.length, 4) }}>
            <Names site={site} kicker={T.kicker} events={events} />
          </div>
        </div>
      </section>
    ) : null,
    shalimar: (
      <section className="wy-hero" style={{ backgroundImage: `url(${a.open})` }}>
        <div className="wy-petals" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${(rnd(i, 5) * 100).toFixed(1)}%`, animationDelay: `${(rnd(i, 6) * 8).toFixed(2)}s`, animationDuration: `${(7 + rnd(i, 7) * 6).toFixed(2)}s` }} />)}</div>
        <Names site={site} kicker={T.kicker} events={events} />
      </section>
    ),
    phulkari: (
      <section className="wy-hero" style={{ backgroundImage: `url(${a.embroidered})` }}>
        <div className="wy-label"><Names site={site} kicker={T.kicker} events={events} /></div>
      </section>
    ),
    radio: (
      <section className="wy-hero" style={{ backgroundImage: `url(${a.room})` }}>
        <div className="wy-guide"><Names site={site} kicker={T.kicker} events={events} typed /></div>
      </section>
    ),
    sheesh: (
      <section className="wy-hero">
        <div className="wy-arch"><img src={a.arch} alt="" aria-hidden /><div className="wy-arch-in"><Names site={site} kicker={T.kicker} events={events} /></div></div>
      </section>
    ),
    qaleen: (
      <section className="wy-hero wy-carpet-hero">
        <img src={a.fringe} alt="" className="wy-fringe wy-fringe-top" aria-hidden />
        <div className="wy-carpet"><img src={a.carpet} alt="" aria-hidden /><div className="wy-carpet-in"><Names site={site} kicker={T.kicker} events={events} /></div></div>
        <img src={a.fringe} alt="" className="wy-fringe wy-fringe-bot" aria-hidden />
      </section>
    ),
    hala: (
      <section className="wy-hero">
        <div className="wy-ajrak"><img src={a.ajrak} alt="" aria-hidden /><div className="wy-ajrak-in"><Names site={site} kicker={T.kicker} events={events} /></div></div>
      </section>
    ),
    shiraz: (
      <section className="wy-hero">
        <div className="wy-oval"><img src={a.panel} alt="" aria-hidden /><span className="wy-glint" aria-hidden /><div className="wy-oval-in"><Names site={site} kicker={T.kicker} events={events} /></div></div>
      </section>
    ),
    album: (
      <section className="wy-hero">
        <div className="wy-page wy-first">
          <Names site={site} kicker={T.kicker} events={events} />
          {photos[0] && <figure className="wy-photo wy-tilt-r"><img src={photos[0]} alt="" /></figure>}
        </div>
      </section>
    ),
  }[kind];

  return (
    <div className={`wy wy-${kind} ${L ? `wy-lk-${site.slug}` : ""}`} style={{ ["--paper" as string]: a.paper ? `url(${a.paper})` : "none", ["--marble" as string]: `url(${a.marble ?? a.paper})`, ["--mirror" as string]: `url(${a.mirror})`, ...(L?.vars ?? {}) } as CSSProperties}>
      {open && <div className="wy-cover">{Opening ? <Opening a={a} onStart={() => music.play()} onDone={done} /> : <LookOpening a={a} L={L!} names={`${site.groom} & ${site.bride}`} onStart={() => music.play()} onDone={done} />}</div>}

      <main className="wy-col">
        {hero}

        {(kind === "hala" || kind === "shiraz") && <img src={a.band} alt="" className="wy-band" aria-hidden />}
        <section className="wy-box wy-welcome">
          {kind === "qaleen" && <img src={a.cypress} alt="" className="wy-cypress" aria-hidden />}
          {kind === "shiraz" && <img src={a.vase} alt="" className="wy-vase" aria-hidden />}
          {site.bismillah && <p className="wy-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          {family && <p className="wy-dear">Dear {family.name},</p>}
          {site.intro && <p className="wy-body">{site.intro}</p>}
          <div className="wy-parents">
            {site.groomParents && <div><p className="wy-par">{site.groomParents}</p><p className="wy-of">on the wedding of their son, {site.groom}</p></div>}
            {site.brideParents && <div><p className="wy-par">{site.brideParents}</p><p className="wy-of">on the wedding of their daughter, {site.bride}</p></div>}
          </div>
          {family && <p className="wy-seats">{cap(NUM[family.seats] ?? String(family.seats))} {family.seats === 1 ? "seat" : "seats"} reserved for you</p>}
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wy-story">
            <h2 className="wy-h2">{kind === "album" ? "How it all began" : "Our story"}</h2>
            {site.story.map((m, i) => (
              <Reveal key={m.year + m.place} cls={`wy-moment wy-ev-${i % 2 ? "r" : "l"}`}>
                {kind === "album" && photos[i + 1] && <figure className={`wy-photo ${i % 2 ? "wy-tilt-l" : "wy-tilt-r"}`}><img src={photos[i + 1]} alt="" /></figure>}
                <p className="wy-caption"><span className="wy-year">{m.year}</span>, {m.place}</p>
                <p className="wy-body">{m.text}</p>
              </Reveal>
            ))}
          </section>
        )}

        {kind !== "album" && a.couple && (
          <section className="wy-couple"><Reveal><img src={a.couple} alt={`${site.groom} and ${site.bride}`} /></Reveal></section>
        )}

        <section className={`wy-events ${L?.evBg ? "wy-lk-evbg" : ""}`} style={L?.evBg ? { ["--evbg" as string]: `url(${a[L.evBg]})` } as CSSProperties : undefined}>
          {L?.mover && <Reveal cls="wy-lk-move"><img src={a[L.mover]} alt="" aria-hidden /></Reveal>}
          <h2 className="wy-h2">{T.eventsTitle}</h2>
          <p className="wy-sub">{T.eventsSub(events.length, famShort)}</p>
          {events.map((e, i) => <EventCard key={e.id} site={site} kind={kind} e={e} i={i} />)}
        </section>

        <section className="wy-box wy-day">
          {kind === "shalimar" && <img src={a.lotus} alt="" className="wy-day-art" aria-hidden />}
          {kind === "sheesh" && <img src={a.chandelier} alt="" className="wy-day-art" aria-hidden />}
          {kind === "phulkari" && <img src={a.motif} alt="" className="wy-day-art wy-spin" aria-hidden />}
          {kind === "album" && <div className="wy-strip" aria-hidden>{photos.slice(1, 4).map(p => <img key={p} src={p} alt="" />)}</div>}
          {kind === "radio" && <div className="wy-dial-face" aria-hidden><span /></div>}
          {kind === "qaleen" && <img src={a.peacocks} alt="" className="wy-day-art wy-peacocks" aria-hidden />}
          {kind === "hala" && <img src={a.lattu} alt="" className="wy-day-art wy-spinning" aria-hidden />}
          {kind === "shiraz" && <img src={a.lantern} alt="" className="wy-day-art wy-hanging" aria-hidden />}
          {L?.day && <img src={a[L.day]} alt="" className="wy-day-art wy-lk-day" aria-hidden />}
          <h2 className="wy-h2">The big day</h2>
          <p className="wy-body">{big.name} · {dayLine(big)}</p>
          <Countdown to={at(big)} label={`${T.countLabel} ${kind === "radio" ? "" : "the "}${big.name}`.replace("  ", " ")} />
        </section>

        <section className="wy-box wy-reply" id="reply">
          <h2 className="wy-h2">{T.replyTitle}</h2>
          {by && <p className="wy-small">Kindly reply by {by}</p>}
          {family ? (
            !form ? <ReplyGate site={site} kind={kind} onOpen={() => setForm(true)} /> : (
              <div className="wy-form">
                <p className="ws-body">Tell us who is coming to each celebration, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </div>
            )
          ) : (
            <div className="wy-form">
              <p className="ws-body">Each invited family replies from their own link, which shows their celebrations and the seats kept for them.</p>
              {samples.length > 0 && (
                <div className="ws-samples">
                  <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                  <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} celebrations · {f.seats} seats</span></Link></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="wy-foot">
          {kind === "album" ? (
            <div className="wy-closing-album"><img src={a.closed} alt="" aria-hidden /></div>
          ) : (
            <div className={`wy-end ${kind === "look" ? "wy-lk-end" : ""}`} style={{ backgroundImage: `url(${a.ending})` }}><p className="wy-end-line">{T.endLine}</p></div>
          )}
          {kind === "album" && <p className="wy-end-line wy-end-dark">{T.endLine}</p>}
          {site.closing && <p className="wy-closing">{site.closing}</p>}
          <p className="wy-sign">{site.groom} &amp; {site.bride}</p>
          <p className="wy-small">With love, the {fams} families</p>
          {site.sample && <p className="wy-small">Sample Dawatnama. All names, families, dates, venues and the story are fictional.</p>}
          <Link href="/designs?f=sample" className="wy-made">A Noor-e-Rasm wedding Dawatnama</Link>
        </footer>
      </main>

      <button className={`wy-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}

function Names({ site, kicker, events, typed }: { site: Site; kicker: string; events: SiteEvent[]; typed?: boolean }) {
  return (
    <div className="wy-names-box">
      <p className={`wy-kicker ${typed ? "wy-typed" : ""}`}>{kicker}</p>
      <h1 className="wy-names"><span className="wy-n1">{site.groom}</span><span className="wy-amp">&amp;</span><span className="wy-n2">{site.bride}</span></h1>
      <p className="wy-urdu" lang="ur">{site.urdu}</p>
      <p className="wy-when">{rangeLine(events)} · {site.city.split(",")[0]}</p>
    </div>
  );
}
