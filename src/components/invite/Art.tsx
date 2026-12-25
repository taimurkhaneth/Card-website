"use client";
/* eslint-disable @next/next/no-img-element */

import { useLayoutEffect, useRef } from "react";
import type { ArtSpec, Content, EventItem } from "@/lib/types";
import { dateParts } from "@/lib/format";
import { namesOf } from "./names";
import { phArt } from "@/lib/ph";
import { Ambient, themeFor } from "./Ambient";
import { Birds } from "./SceneStory";
import "./scene.css";
import "@fontsource/pacifico/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel-decorative/400.css";
import "@fontsource/allura/400.css";
import "@fontsource/italianno/400.css";
import "@fontsource/tangerine/700.css";
import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource/lilita-one/400.css";
import "@fontsource/nunito/600.css";
import "@fontsource/nunito/800.css";
import "@fontsource/chewy/400.css";
import "@fontsource/baloo-2/600.css";
import "@fontsource/gluten/600.css";
import "@fontsource/comfortaa/600.css";
import "@fontsource/sniglet/400.css";
import "@fontsource/sniglet/800.css";

/** The words an illustrated invitation shows on its artwork. */
export function artWords(content: Content, first: EventItem | null, eventCount: number) {
  const n = namesOf(content);
  let kicker = "", lines: string[] = [], single = false;
  if (content.kind === "birthday") {
    kicker = content.intro || "You're invited to";
    lines = [content.ageText ? `${content.personName || n.a} turns ${content.ageText}` : (content.personName || n.a || content.eventTitle)];
    single = true;
  } else if (content.kind === "event") {
    kicker = content.intro || "You are invited to";
    lines = [content.eventTitle || content.personName || n.a];
    single = true;
  } else {
    kicker = eventCount === 1 && first?.name ? `The ${first.name} of` : "The wedding of";
    lines = n.b ? [n.a, n.b] : [n.a];
  }
  let date = "";
  if (first?.date) {
    const d = dateParts(first.date);
    date = [d.weekday, String(Number(d.day)), d.month, d.year].filter(Boolean).join(" · ");
  }
  const venue = first ? [first.venue, first.venue ? "" : first.address].filter(Boolean).join("") : "";
  const closing = content.closing && content.closing.length <= 44 ? content.closing : "Your presence will be our honour";
  return { kicker, lines, single, date, venue, closing, bismillah: content.showBismillah && content.kind !== "birthday" };
}

function Words({ content, first, eventCount, art, card }: { content: Content; first: EventItem | null; eventCount: number; art: ArtSpec; card: boolean }) {
  const w = artWords(content, first, eventCount);
  const long = w.lines.some(l => l.length > 14);
  return (
    <div className="art-words">
      {w.bismillah && <p className="art-bism" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
      <p className="art-kicker">{w.kicker}</p>
      <h1 className={`art-names ${w.single ? "is-single" : ""} ${long ? "is-long" : ""}`} style={art.nameColor ? { color: art.nameColor, backgroundImage: "none", WebkitTextFillColor: art.nameColor } : undefined}>
        {w.lines.map((l, i) => (
          <span key={i} className="art-name">{i > 0 && <span className="art-amp">&amp;</span>}{l}</span>
        ))}
      </h1>
      <svg className="art-orn" viewBox="0 0 140 14" aria-hidden><path d="M4 7c14-6 30-6 44 0M92 7c14 6 30 6 44 0" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M70 2l5 5-5 5-5-5z" fill="currentColor" /><circle cx="56" cy="7" r="1.6" fill="currentColor" /><circle cx="84" cy="7" r="1.6" fill="currentColor" /></svg>
      {w.date && <p className="art-date">{w.date}</p>}
      {w.venue && <p className="art-venue">{w.venue}</p>}
      {card && <p className="art-closing">{w.closing}</p>}
      {card && <svg className="art-star" viewBox="0 0 24 24" aria-hidden><path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z" fill="none" stroke="currentColor" strokeWidth="1" /><circle cx="12" cy="11" r="2.4" fill="none" stroke="currentColor" strokeWidth="1" /></svg>}
    </div>
  );
}


const NUM = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen"];
function clock(t?: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return "";
  return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
}
const ORN = [
  <><path d="M4 7c14-6 30-6 44 0M92 7c14 6 30 6 44 0" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M70 2l5 5-5 5-5-5z" fill="currentColor" /><circle cx="56" cy="7" r="1.6" fill="currentColor" /><circle cx="84" cy="7" r="1.6" fill="currentColor" /></>,
  <><path d="M14 7h44M82 7h44" stroke="currentColor" strokeWidth=".8" /><path d="M70 1l6 6-6 6-6-6z" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M70 4.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="currentColor" /></>,
  <><path d="M16 7h30M94 7h30" stroke="currentColor" strokeWidth=".8" />{([[55, 3], [70, 6], [85, 3]] as const).map(([x, r]) => <path key={x} d={`M${x} ${7 - r}Q${x} 7 ${x + r} 7Q${x} 7 ${x} ${7 + r}Q${x} 7 ${x - r} 7Q${x} 7 ${x} ${7 - r}Z`} fill="currentColor" />)}</>,
  <><path d="M8 8c18-9 34 5 52-2M80 6c18 7 34-7 52 2" fill="none" stroke="currentColor" strokeWidth="1" /><circle cx="70" cy="7" r="3" fill="none" stroke="currentColor" strokeWidth="1" /><circle cx="70" cy="7" r="1" fill="currentColor" /></>,
];
const Orn = ({ v = 0 }: { v?: number }) => <svg className="aw-orn" viewBox="0 0 140 14" aria-hidden>{ORN[v % ORN.length]}</svg>;

/** Typography sets. Each design names one, so neighbouring cards never share a look.
 *  orn: ornament, date: how the date is laid out. Fonts and name colour live in art.css (.awt-<id>). */
const TYPE_SETS: Record<string, { orn: number; date: "line" | "block" | "split" | "pill" | "ticket" | "plain" }> = {
  royal: { orn: 0, date: "line" }, copper: { orn: 1, date: "block" }, engraved: { orn: 2, date: "block" },
  editorial: { orn: 1, date: "split" }, parisian: { orn: 3, date: "line" }, allura: { orn: 2, date: "split" },
  italianno: { orn: 3, date: "block" }, tangerine: { orn: 0, date: "split" }, yeseva: { orn: 1, date: "line" },
  pop: { orn: 0, date: "pill" }, lilita: { orn: 0, date: "ticket" }, chewy: { orn: 0, date: "plain" },
  gluten: { orn: 0, date: "pill" }, sniglet: { orn: 0, date: "ticket" },
};

/** Shrinks a words block that is taller than its slot (small phones, long names). */
function useFit<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      el.style.zoom = "";
      const over = el.scrollHeight / Math.max(1, el.clientHeight);
      if (over > 1.01) el.style.zoom = String(Math.max(0.7, 1 / over));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, []);
  return ref;
}

/** Words laid out the way each collection's artwork was designed. */
function StyledWords({ art, content, first, eventCount }: { art: ArtSpec; content: Content; first: EventItem | null; eventCount: number }) {
  const s = art.sample ?? {};
  const st = art.style!;
  const n = namesOf(content);
  const fitRef = useFit<HTMLDivElement>();
  const ty = art.type ?? (st === "kids" ? "pop" : "royal");
  const T = TYPE_SETS[ty] ?? TYPE_SETS.royal;
  let date = "";
  let dateEl: React.ReactNode = null;
  if (first?.date) {
    const d = dateParts(first.date);
    const time = clock(first.startTime);
    date = st === "kids"
      ? [d.weekday.slice(0, 3), `${Number(d.day)} ${d.month}`, time].filter(Boolean).join(" · ")
      : st === "adult"
      ? [d.weekday, `${Number(d.day)} ${d.month}`, time].filter(Boolean).join(" · ")
      : [d.weekday, String(Number(d.day)), d.month, d.year].filter(Boolean).join(" · ");
    if (T.date === "block") dateEl = (
      <div className="aw-dblock"><span>{d.weekday}</span><b>{Number(d.day)}</b><span>{d.month}</span><em>{[d.year, st === "adult" ? time : ""].filter(Boolean).join(" · ")}</em></div>
    );
    else if (T.date === "split") dateEl = (
      <div className="aw-dsplit"><span>{d.weekday}{st === "adult" && time ? ` · ${time}` : ""}</span><em>{Number(d.day)} {d.month} {d.year}</em></div>
    );
    else dateEl = <p className="aw-date">{date}</p>;
  }
  const venue = first?.venue || first?.address || s.venue || "";
  const kicker = content.intro || s.kicker || "";
  const sub = content.message && content.message.length <= 60 ? content.message : (s.sub || "");
  const closing = content.closing && content.closing.length <= 48 ? content.closing : (s.closing || "Your presence will be our honour");
  const title = content.eventTitle || s.title || "";
  const person = content.personName || s.name || n.a;
  const ink = art.dark ? undefined : art.ink;
  const style = { ["--aw-ink" as string]: ink, ["--aw-accent" as string]: art.accent } as React.CSSProperties;
  const long = (t: string, k: number) => (t.length > k ? "is-long" : "");

  if (st === "kids") {
    const age = content.ageText || s.age || "";
    const ageN = Number(age);
    return (
      <div ref={fitRef} className={`aw aw-kids awt-${ty}`} style={style}>
        <p className="aw-k">{kicker || "Join us to celebrate"}</p>
        <h1 className={`aw-kname ${long(person, 9)}`}>{person}</h1>
        {age && <p className="aw-turn">is turning {NUM[ageN] || age}!</p>}
        {date && <p className={T.date === "ticket" ? "aw-ticket" : T.date === "plain" ? "aw-plain" : "aw-pill"}>{T.date === "plain" ? <>&#10022; {date} &#10022;</> : date}</p>}
        {venue && <p className="aw-kvenue">{venue}</p>}
        <p className="aw-knote">{sub || "Games · cake · surprises"}</p>
      </div>
    );
  }
  const wedKicker = eventCount === 1 && first?.name ? `The ${first.name} of` : (s.kicker || "The wedding of");
  return (
    <div ref={fitRef} className={`aw aw-${st} awt-${ty}`} style={style}>
      {st === "islamic" && (content.urduMessage || s.urdu) && <p className="aw-urdu" lang="ur">{content.urduMessage || s.urdu}</p>}
      {(st === "wedding" || st === "aqiqah") && content.showBismillah !== false && <p className="aw-bism" lang="ar">بسم الله الرحمن الرحيم</p>}
      <p className="aw-k">{st === "wedding" ? wedKicker : kicker}</p>
      {st === "wedding" || st === "anniv" ? (
        <h1 className={`aw-script aw-names ${long(n.a + n.b, 14)}`}>{n.a}{n.b && <><span className="aw-amp"> &amp; </span>{n.b}</>}</h1>
      ) : st === "adult" ? (
        <>
          <h1 className={`aw-script aw-big ${long(person, 8)}`}>{person}&rsquo;s</h1>
          {title && <p className="aw-serif">{title}</p>}
        </>
      ) : st === "aqiqah" ? (
        <>
          <h1 className="aw-script aw-title">{title || "Aqiqah"}</h1>
          {sub && <p className="aw-sub aw-sub-tight">{sub}</p>}
          <p className={`aw-baby ${long(person, 16)}`}>{person}</p>
        </>
      ) : (
        <>
          <h1 className={`aw-script aw-title ${long(title, 15)}`}>{title}</h1>
          {sub && <p className="aw-sub">{sub}</p>}
        </>
      )}
      {st === "anniv" && sub && <p className="aw-sub">{sub}</p>}
      <Orn v={T.orn} />
      {dateEl}
      {venue && <p className="aw-venue">{venue}</p>}
      <p className="aw-close">{closing}</p>
    </div>
  );
}

/** The card itself, at a fixed 2:3 ratio so words sit exactly where the artwork leaves room. */
export function ArtCard({ art, content, first, eventCount, still, bare }: { art: ArtSpec; content: Content; first: EventItem | null; eventCount: number; still?: boolean; bare?: boolean }) {
  if (art.fixed) { bare = true; still = true; }
  if (art.variant === "card") {
    return (
      <div className={`art-card art-paper ${art.dark ? "is-dark" : ""}`}>
        <span className="art-rule" aria-hidden />
        <div className="art-pic"><img src={art.image} alt="" draggable={false} fetchPriority="high" style={{ background: phArt(art.image) }} /></div>
        <div className="art-body"><Words content={content} first={first} eventCount={eventCount} art={art} card /></div>
      </div>
    );
  }
  const x = art.x ?? 50;
  const w = art.w ?? (art.style ? 84 : 72);
  return (
    <div className={`art-card art-full ${art.dark ? "is-dark" : ""} ${art.style ? `has-style aws-${art.style}` : ""} ${still || bare ? "" : "is-live"}`}>
      <img className="art-img" src={art.image} alt="" draggable={false} fetchPriority="high" style={{ background: phArt(art.image) }} />
      {!still && !bare && <Ambient theme={themeFor(art.style, art.image, art.dark)} />}
      {!still && !bare && (!art.style || art.style === "wedding" || art.style === "anniv") && <Birds light={art.dark} n={2} />}
      {bare ? null : <>
      {art.style === "kids" && (content.ageText || art.sample?.age) && (
        <span className="aw-badge" style={{ background: art.accent }} aria-hidden>{(content.ageText || art.sample?.age || "").slice(0, 2)}</span>
      )}
      <div className={`art-slot ${art.plate ? `art-plate-${art.plate}` : ""}`} style={{ top: `${art.top}%`, height: `${art.bottom - art.top}%`, left: `${x - w / 2}%`, width: `${w}%` }}>
        {art.style ? <StyledWords art={art} content={content} first={first} eventCount={eventCount} /> : <Words content={content} first={first} eventCount={eventCount} art={art} card={false} />}
      </div>
      </>}
    </div>
  );
}

/** Cover: the card on a softly blurred copy of its own artwork. */
export function ArtCover({ art, content, first, eventCount, still }: { art?: ArtSpec | null; content: Content; first: EventItem | null; eventCount: number; still?: boolean }) {
  if (!art) return <section className="cv cv-art"><p className="art-missing">Artwork appears here</p></section>;
  return (
    <section className={`cv cv-art ${art.dark ? "is-dark" : ""}`}>
      <div className="art-backdrop" style={{ backgroundImage: `url(${art.image}), ${phArt(art.image) ?? "none"}` }} aria-hidden />
      <ArtCard art={art} content={content} first={first} eventCount={eventCount} still={still} />
    </section>
  );
}
