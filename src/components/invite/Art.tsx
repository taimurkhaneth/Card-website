"use client";
/* eslint-disable @next/next/no-img-element */

import type { ArtSpec, Content, EventItem } from "@/lib/types";
import { dateParts } from "@/lib/format";
import { namesOf } from "./names";
import "@fontsource/pacifico/400.css";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";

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
const Orn = () => <svg className="aw-orn" viewBox="0 0 140 14" aria-hidden><path d="M4 7c14-6 30-6 44 0M92 7c14 6 30 6 44 0" fill="none" stroke="currentColor" strokeWidth="1" /><path d="M70 2l5 5-5 5-5-5z" fill="currentColor" /><circle cx="56" cy="7" r="1.6" fill="currentColor" /><circle cx="84" cy="7" r="1.6" fill="currentColor" /></svg>;

/** Words laid out the way each collection's artwork was designed. */
function StyledWords({ art, content, first, eventCount }: { art: ArtSpec; content: Content; first: EventItem | null; eventCount: number }) {
  const s = art.sample ?? {};
  const st = art.style!;
  const n = namesOf(content);
  let date = "";
  if (first?.date) {
    const d = dateParts(first.date);
    date = st === "kids" || st === "adult"
      ? [d.weekday, `${Number(d.day)} ${d.month}`, clock(first.startTime)].filter(Boolean).join(" · ")
      : [d.weekday, String(Number(d.day)), d.month, d.year].filter(Boolean).join(" · ");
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
      <div className="aw aw-kids" style={style}>
        <p className="aw-k">{kicker || "Join us to celebrate"}</p>
        <h1 className={`aw-kname ${long(person, 9)}`}>{person}</h1>
        {age && <p className="aw-turn">is turning {NUM[ageN] || age}!</p>}
        {date && <p className="aw-pill">{date}</p>}
        {venue && <p className="aw-kvenue">{venue}</p>}
        <p className="aw-knote">{sub || "Games · cake · surprises"}</p>
      </div>
    );
  }
  const wedKicker = eventCount === 1 && first?.name ? `The ${first.name} of` : (s.kicker || "The wedding of");
  return (
    <div className={`aw aw-${st}`} style={style}>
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
      <Orn />
      {date && <p className="aw-date">{date}</p>}
      {venue && <p className="aw-venue">{venue}</p>}
      <p className="aw-close">{closing}</p>
    </div>
  );
}

/** The card itself, at a fixed 2:3 ratio so words sit exactly where the artwork leaves room. */
export function ArtCard({ art, content, first, eventCount }: { art: ArtSpec; content: Content; first: EventItem | null; eventCount: number }) {
  if (art.variant === "card") {
    return (
      <div className={`art-card art-paper ${art.dark ? "is-dark" : ""}`}>
        <span className="art-rule" aria-hidden />
        <div className="art-pic"><img src={art.image} alt="" draggable={false} /></div>
        <div className="art-body"><Words content={content} first={first} eventCount={eventCount} art={art} card /></div>
      </div>
    );
  }
  const x = art.x ?? 50;
  const w = art.w ?? (art.style ? 84 : 72);
  return (
    <div className={`art-card art-full ${art.dark ? "is-dark" : ""} ${art.style ? `has-style aws-${art.style}` : ""}`}>
      <img className="art-img" src={art.image} alt="" draggable={false} />
      {art.style === "kids" && (content.ageText || art.sample?.age) && (
        <span className="aw-badge" style={{ background: art.accent }} aria-hidden>{(content.ageText || art.sample?.age || "").slice(0, 2)}</span>
      )}
      <div className="art-slot" style={{ top: `${art.top}%`, height: `${art.bottom - art.top}%`, left: `${x - w / 2}%`, width: `${w}%` }}>
        {art.style ? <StyledWords art={art} content={content} first={first} eventCount={eventCount} /> : <Words content={content} first={first} eventCount={eventCount} art={art} card={false} />}
      </div>
    </div>
  );
}

/** Cover: the card on a softly blurred copy of its own artwork. */
export function ArtCover({ art, content, first, eventCount }: { art?: ArtSpec | null; content: Content; first: EventItem | null; eventCount: number }) {
  if (!art) return <section className="cv cv-art"><p className="art-missing">Artwork appears here</p></section>;
  return (
    <section className={`cv cv-art ${art.dark ? "is-dark" : ""}`}>
      <div className="art-backdrop" style={{ backgroundImage: `url(${art.image})` }} aria-hidden />
      <ArtCard art={art} content={content} first={first} eventCount={eventCount} />
    </section>
  );
}
