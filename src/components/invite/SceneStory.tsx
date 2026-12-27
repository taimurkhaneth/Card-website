"use client";
/* eslint-disable @next/next/no-img-element */
import { createPortal } from "react-dom";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Content, EventItem, GuestView, SceneFx, ScenePage, SceneProp, SceneSpec } from "@/lib/types";
import { calendarLink, fmtDate, fmtDay, fmtTime, mapLink } from "@/lib/format";
import { namesOf } from "./names";
import { Ambient } from "./Ambient";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/noto-nastaliq-urdu/400.css";
import "./scene.css";

type Slide = { kind: ScenePage["role"]; page: ScenePage; e?: EventItem; ms: number };

const VERSE = {
  ar: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  en: "And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them, and He placed between you affection and mercy.",
  ref: "Surah Ar-Rum, 30:21",
  dua: "بَارَكَ اللّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
  duaEn: "May Allah bless you both, shower His blessings upon you, and join you together in goodness.",
};
const BISMILLAH = "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ";

/** Builds the pages: cover, verse, one page per celebration, the family, and the end. */
function slidesFor(spec: SceneSpec, content: Content, events: EventItem[], hasFamily: boolean): Slide[] {
  const out: Slide[] = [];
  const pick = (role: ScenePage["role"]) => spec.pages.find(p => p.role === role);
  const cover = pick("cover"); if (cover) out.push({ kind: "cover", page: cover, ms: 8500 });
  const verse = pick("verse"); if (verse && content.kind === "wedding") out.push({ kind: "verse", page: verse, ms: 10000 });
  const evPages = spec.pages.filter(p => p.role === "event");
  for (const e of events) {
    const n = e.name.toLowerCase();
    const page = evPages.find(p => p.match?.some(m => n.includes(m))) ?? evPages.find(p => !p.match) ?? evPages[0];
    if (page) out.push({ kind: "event", page, e, ms: 9500 });
  }
  const fam = pick("family"); if (fam && hasFamily) out.push({ kind: "family", page: fam, ms: 9500 });
  const end = pick("end"); if (end) out.push({ kind: "end", page: end, ms: 0 });
  return out;
}

/** Little birds crossing the sky, drawn in the browser. */
/* The name colour is chosen for the light pages; on a dark page (or a pale colour on a light page) it is
   lightened or deepened so the names and the Arabic line always stand out from the picture. */
function lum(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim()); if (!m) return -1;
  const n = parseInt(m[1], 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
function readableName(color: string | undefined, dark: boolean) {
  if (!color) return "var(--gold)";
  const L = lum(color); if (L < 0) return color;
  if (dark && L < .4) return `color-mix(in srgb, ${color} 28%, #FFF1CF)`;
  if (!dark && L > .32) return `color-mix(in srgb, ${color} 52%, #22160E)`;
  return color;
}

export function Birds({ light, n = 3 }: { light?: boolean; n?: number }) {
  return (
    <div className="ss-birds" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 40 20" className="ss-bird" style={{ top: `${10 + i * 7}%`, animationDelay: `${i * 1.3}s`, ["--s" as string]: String(1 - i * .18) } as CSSProperties}>
          <path className="ss-wing ss-wl" d="M20 12 C 14 4, 8 4, 2 8 C 8 7, 14 9, 20 12" fill={light ? "#FFF6E6" : "#4A3F35"} />
          <path className="ss-wing ss-wr" d="M20 12 C 26 4, 32 4, 38 8 C 32 7, 26 9, 20 12" fill={light ? "#FFF6E6" : "#4A3F35"} />
        </svg>
      ))}
    </div>
  );
}

/** Pictures on the page that move: placed by their centre in % of the picture. */
function Props({ props }: { props?: SceneProp[] }) {
  if (!props?.length) return null;
  return <>{props.map((p, k) => (
    <span key={k} className="ss-prop" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, zIndex: p.z ?? 4 }} aria-hidden>
      <img src={p.src} alt="" className={`ss-a-${p.anim ?? "fade"} ${p.flip ? "ss-flipx" : ""}`} decoding="async" draggable={false}
        style={{ animationDelay: `${p.delay ?? 0}s`, ...(p.dur ? { animationDuration: `${p.dur}s` } : {}) }} />
    </span>
  ))}</>;
}

function Fx({ fx, spec, dark }: { fx?: SceneFx[]; spec: SceneSpec; dark?: boolean }) {
  if (!fx?.length) return null;
  const S = spec.sprites ?? {};
  return (
    <>
      {fx.includes("petals") && <div className="ss-amb"><Ambient theme="petals" /></div>}
      {fx.includes("gold") && <div className="ss-amb"><Ambient theme="gold" /></div>}
      {fx.includes("stars") && <div className="ss-amb ss-amb-top"><Ambient theme="stars" /></div>}
      {(["bubbles", "glitter", "hearts", "confetti", "butterflies"] as const).map(t => fx.includes(t) && <div key={t} className="ss-amb"><Ambient theme={t} /></div>)}
      {fx.includes("birds") && <Birds light={dark} />}
      {fx.includes("doves") && <Birds light n={2} />}
      {fx.includes("moon") && S.moon && <img src={S.moon} alt="" className="ss-moon" aria-hidden />}
      {fx.includes("lanterns") && S.lantern && <>
        <img src={S.lantern} alt="" className="ss-hang ss-hang-l" aria-hidden />
        <img src={S.lantern} alt="" className="ss-hang ss-hang-r" aria-hidden />
      </>}
      {fx.includes("garlands") && S.garland && <>
        <img src={S.garland} alt="" className="ss-garland ss-garland-l" aria-hidden />
        <img src={S.garland} alt="" className="ss-garland ss-garland-r" aria-hidden />
      </>}
      {fx.includes("swing") && S.swing && <img src={S.swing} alt="" className="ss-swing" aria-hidden />}
      {fx.includes("parrots") && S.parrots && <img src={S.parrots} alt="" className="ss-parrots" aria-hidden />}
    </>
  );
}

function Words({ s, content, spec, family }: { s: Slide; content: Content; spec: SceneSpec; family: { title: string; urdu: string; names: string[] } | null }) {
  const n = namesOf(content);
  const p = s.page;
  const [t0, t1] = p.text ?? [7, 46];
  const style = { top: `${t0}%`, height: `${t1 - t0}%`, width: `${p.w ?? 82}%`, left: `${p.x ?? 50}%`, ["--name" as string]: readableName(spec.nameColor, !!p.dark) } as CSSProperties;
  // Long details shrink to fit the space the picture leaves for words.
  const outer = useRef<HTMLDivElement>(null), inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const o = outer.current, n = inner.current; if (!o || !n) return;
    const fit = () => {
      n.style.transform = ""; const k = o.clientHeight / Math.max(1, n.scrollHeight); n.style.transform = k < 1 ? `scale(${Math.max(.55, k)})` : "";
      // On thin phones the picture is cropped at the sides; move the words back inside the screen if they spill over.
      o.style.marginLeft = "0px";
      const r = o.getBoundingClientRect(), W = window.innerWidth, pad = 12;
      const dx = r.left < pad ? pad - r.left : r.right > W - pad ? W - pad - r.right : 0;
      if (dx) o.style.marginLeft = `${dx}px`;
    };
    fit(); const ro = new ResizeObserver(fit); ro.observe(o); document.fonts?.ready.then(fit).catch(() => {});
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, []);
  let i = 0;
  const L = (cls: string, children: ReactNode, extra?: object) => <div className={`ss-l ${cls}`} style={{ animationDelay: `${.35 + (i++) * .32}s` }} {...extra}>{children}</div>;
  let body: ReactNode = null;
  if (s.kind === "cover") {
    const first = s.e;
    body = <>
      {content.showBismillah && L("ss-bism", BISMILLAH, { lang: "ar" })}
      {L("ss-kick", content.intro || "Together with their families")}
      <h1 className={`ss-names ${content.kind === "event" ? "ss-names-sm" : ""}`}><span className="ss-write" style={{ animationDelay: "1s" }}>{n.a}</span>{n.b && <><span className="ss-amp ss-l" style={{ animationDelay: "2.2s" }}>&amp;</span><span className="ss-write" style={{ animationDelay: "2.5s" }}>{n.b}</span></>}</h1>
      {(i += 6, null)}
      {content.kind === "birthday" && content.ageText && L("ss-age", <><span>turns</span><b>{content.ageText}</b></>)}
      {first?.date && L("ss-date", `${fmtDay(first.date)} · ${fmtDate(first.date)}`)}
    </>;
  } else if (s.kind === "verse") {
    body = <>
      {L("ss-ar", VERSE.ar, { lang: "ar", dir: "rtl" })}
      {L("ss-tr", VERSE.en)}
      {L("ss-ref", VERSE.ref)}
      {L("ss-ar ss-ar-dua", VERSE.dua, { lang: "ar", dir: "rtl" })}
      {L("ss-tr", VERSE.duaEn)}
    </>;
  } else if (s.kind === "event" && s.e) {
    const e = s.e;
    const title = n.b ? `${n.a} & ${n.b}` : n.a;
    body = <>
      {L("ss-kick", "You are warmly invited to the")}
      <h2 className="ss-ev"><span className="ss-write" style={{ animationDelay: ".7s" }}>{e.name}</span></h2>
      {(i += 3, null)}
      {e.date && L("ss-date", `${fmtDay(e.date)}, ${fmtDate(e.date)}`)}
      {e.startTime && L("ss-time", fmtTime(e.startTime) + (e.endTime ? ` to ${fmtTime(e.endTime)}` : ""))}
      {(e.venue || e.address) && L("ss-venue", <>{e.venue && <b>{e.venue}</b>}{e.address && <span>{e.address}</span>}</>)}
      {e.dressCode && L("ss-small", `Dress code: ${e.dressCode}`)}
      {e.note && L("ss-small", e.note)}
      {L("ss-acts", <>
        {(e.venue || e.address || e.mapUrl) && <a className="ss-btn" href={mapLink(e)} target="_blank" rel="noreferrer">Directions</a>}
        {e.date && <a className="ss-btn" href={calendarLink(e, title)} target="_blank" rel="noreferrer">Add to calendar</a>}
      </>)}
    </>;
  } else if (s.kind === "family" && family) {
    body = <>
      {L("ss-ur", family.urdu, { lang: "ur", dir: "rtl" })}
      {L("ss-kick", family.title)}
      <ul className="ss-fam">{family.names.map((x, k) => <li key={x + k} className="ss-l" style={{ animationDelay: `${1 + k * .16}s` }}>{x}</li>)}</ul>
    </>;
  } else if (s.kind === "end") {
    body = <>
      {content.kind === "wedding" && L("ss-bism", "اللّٰهُمَّ بَارِكْ لَهُمَا", { lang: "ar" })}
      {content.kind === "event" && content.showBismillah && L("ss-bism", "بَارَكَ اللّٰهُ", { lang: "ar" })}
      {L("ss-kick", content.closing || "Your presence will be our honour")}
      <h2 className="ss-names ss-names-sm"><span className="ss-write" style={{ animationDelay: ".8s" }}>{n.b ? `${n.a} & ${n.b}` : content.kind === "birthday" ? `${n.a}${content.ageText ? ` turns ${content.ageText}` : ""}` : n.a}</span></h2>
      {(i += 3, null)}
      {L("ss-acts", <>
        {content.showRsvp && <button type="button" className="ss-btn ss-btn-main" onClick={() => document.querySelector(".inv-rsvp")?.scrollIntoView({ behavior: "smooth" })}>Reply now</button>}
        <button type="button" className="ss-btn" onClick={() => document.querySelector(".inv-body")?.scrollIntoView({ behavior: "smooth" })}>All details</button>
      </>)}
    </>;
  }
  return <div ref={outer} className={`ss-words ${p.dark ? "ss-dark" : ""} ${p.inline ? "ss-inline" : ""}`} style={style}><div className="ss-glow" aria-hidden /><div ref={inner} className="ss-fit">{body}</div></div>;
}

export function SceneStory({ spec, content, events, guest, mode, onStart, cover }: {
  spec: SceneSpec; content: Content; events: EventItem[]; guest?: GuestView | null; mode: string; onStart: () => void;
  /** Drawn on the cover page instead of the picture and words (an illustrated card's own cover). */
  cover?: ReactNode;
}) {
  const familyFromContent = content.familyList?.trim()
    ? { title: content.familyTitle || "Awaiting your presence", urdu: "منتظرِ دیدار", names: content.familyList.split("\n").map(x => x.trim()).filter(Boolean) } : null;
  const family = familyFromContent ?? (mode === "demo" && spec.family ? spec.family : null);
  const slides = useMemo(() => {
    const sl = slidesFor(spec, content, events, !!family);
    const first = events.find(e => e.date);
    return sl.map(s => (s.kind === "cover" ? { ...s, e: first } : s));
  }, [spec, content, events, family]);
  const [stage, setStage] = useState<"closed" | "opening" | "story">(mode === "editor" || spec.opening === "none" ? "story" : "closed");
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  // While the guest is reading the details below the card, the pages wait for them.
  const box = useRef<HTMLElement>(null);
  const [away, setAway] = useState(false);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([x]) => setAway(x.intersectionRatio < .45), { threshold: [0, .45, 1] });
    io.observe(el); return () => io.disconnect();
  }, []);
  const [round, setRound] = useState(0);
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);
  const cur = slides[Math.min(at, slides.length - 1)];

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening"); onStart();
    setTimeout(() => setStage("story"), spec.opening === "night" || spec.opening === "lift" ? 900 : 2600);
  };
  const go = useCallback((d: number) => setAt(a => Math.max(0, Math.min(slides.length - 1, a + d))), [slides.length]);

  // Pages turn by themselves; the guest can swipe, tap, or pause.
  useEffect(() => {
    if (stage !== "story" || paused || away || !cur?.ms) return;
    const t = setTimeout(() => go(1), cur.ms);
    return () => clearTimeout(t);
  }, [stage, paused, away, at, cur, go, round]);
  useEffect(() => {
    const vis = () => setPaused(p => (document.hidden ? true : p));
    document.addEventListener("visibilitychange", vis);
    return () => document.removeEventListener("visibilitychange", vis);
  }, []);
  // Load the next picture before its page turns.
  useEffect(() => { const nx = slides[at + 1]; if (nx) { const i = new Image(); i.src = nx.page.bg; } }, [at, slides]);

  const down = (e: React.PointerEvent) => { touch.current = { x: e.clientX, y: e.clientY, t: Date.now() }; };
  const up = (e: React.PointerEvent) => {
    const s = touch.current; touch.current = null;
    if (!s || stage !== "story" || (e.target as HTMLElement).closest("a,button")) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? 1 : -1); return; }
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      go(e.clientX - r.left < r.width * .3 ? -1 : 1);
    }
  };

  const O = spec.opening;
  const [ax, ay] = spec.at ?? [50, 50];
  return (
    <section ref={box} className={`ss ss-${O} ss-${stage} ${spec.aspect ? "ss-contain" : ""}`} style={spec.aspect ? { ["--ar" as string]: String(spec.aspect) } as CSSProperties : undefined} aria-roledescription="story" aria-label="Invitation story">
      <div className="ss-track" onPointerDown={down} onPointerUp={up}>
        {slides.map((s, k) => (
          <div key={`${k}-${round}`} className={`ss-page ${k === at ? "on" : k < at ? "past" : "next"} ${stage === "story" ? "live" : ""}`} aria-hidden={k !== at}>
            {spec.aspect && <div className="ss-backdrop" style={{ backgroundImage: `url(${s.page.bg})` }} aria-hidden />}
            <div className="ss-canvas">
              {s.kind === "cover" && cover ? cover : <>
              <img src={s.page.bg} alt="" className="ss-bg" loading={k < 2 ? "eager" : "lazy"} decoding="async" />
              {s.page.frame && <img src={s.page.frame} alt="" className="ss-frame" loading={k < 2 ? "eager" : "lazy"} />}
              {s.page.frameLit && <img src={s.page.frameLit} alt="" className="ss-frame ss-frame-lit" loading="lazy" />}
              {s.page.tint && <span className={`ss-tint ss-tint-${s.page.tint}`} aria-hidden />}
              {(k === at || Math.abs(k - at) === 1) && <Fx fx={s.page.fx} spec={spec} dark={s.page.dark} />}
              {k === at && stage !== "closed" && <Props props={s.page.props} />}
              {k === at && stage === "story" && <Words s={s} content={content} spec={spec} family={family} />}
              </>}
            </div>
          </div>
        ))}
      </div>

      {stage !== "story" && (
        <div className={`ss-open ss-open-${O} ${stage === "opening" ? "go" : ""}`} style={{ ["--ax" as string]: `${ax}%`, ["--ay" as string]: `${ay}%` } as CSSProperties}>
          <div className="ss-canvas">
          {O === "curtains" ? <>
            <div className="ss-half ss-half-l" style={{ backgroundImage: `url(${spec.closed})` }} />
            <div className="ss-half ss-half-r" style={{ backgroundImage: `url(${spec.closed})` }} />
          </> : O === "night" || O === "lift" ? <div className="ss-veil" /> : <>
            {spec.open && <img src={spec.open} alt="" className="ss-o-open" />}
            <img src={spec.closed} alt="" className="ss-o-closed" fetchPriority="high" />
          </>}
          {O === "envelope" && spec.seal && stage === "closed" && (
            <span className="ss-seal" style={{ left: `${spec.seal[0]}%`, top: `${spec.seal[1]}%`, width: `${spec.seal[2]}%` }} aria-hidden>
              <span>{namesOf(content).initials[0]}<i>&amp;</i>{namesOf(content).initials[1] ?? ""}</span>
            </span>
          )}
          </div>
          {stage === "closed" && <>
            <button type="button" className="ss-tap" onClick={open} aria-label={spec.hint} />
            {guest?.name && <p className="ss-for">For {guest.name}</p>}
            <p className="ss-hint">{spec.hint}</p>
          </>}
        </div>
      )}

      {stage === "story" && (
        <>
          <div className="ss-bars" aria-hidden>
            {slides.map((s, k) => <span key={k}><i className={k < at ? "full" : k === at && s.ms ? "run" : ""} style={k === at && s.ms ? { animationDuration: `${s.ms}ms`, animationPlayState: paused ? "paused" : "running" } : undefined} key={`${at}-${round}`} /></span>)}
          </div>
          <div className="ss-ctrl">
            {at === slides.length - 1
              ? <button type="button" onClick={() => { setAt(0); setRound(r => r + 1); setPaused(false); }}>Watch again</button>
              : <button type="button" onClick={() => setPaused(p => !p)} aria-pressed={paused}>{paused ? "Play" : "Pause"}</button>}
          </div>
          <p className="ss-down" aria-hidden>Scroll for details</p>
          {away && (() => {
            const nx = slides[at + 1];
            const label = !nx ? "Back to the card" : nx.kind === "event" && nx.e ? `Next page: ${nx.e.name}` : nx.kind === "family" ? "Next page: the family" : nx.kind === "verse" ? "Next page: the verse" : "Next page";
            return createPortal(
              <button type="button" className="ss-next" aria-label={label} title={label} onClick={() => { box.current?.scrollIntoView({ behavior: "smooth" }); if (nx) setTimeout(() => go(1), 450); }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 14l6-6 6 6" /></svg>
                <span className="ss-dots" aria-hidden>{slides.map((_, k) => <i key={k} className={k === (nx ? at + 1 : 0) ? "on" : ""} />)}</span>
              </button>, document.body,
            );
          })()}
        </>
      )}
    </section>
  );
}
