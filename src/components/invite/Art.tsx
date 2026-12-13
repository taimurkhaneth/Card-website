"use client";
/* eslint-disable @next/next/no-img-element */

import type { ArtSpec, Content, EventItem } from "@/lib/types";
import { dateParts } from "@/lib/format";
import { namesOf } from "./names";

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
  return (
    <div className={`art-card art-full ${art.dark ? "is-dark" : ""}`}>
      <img className="art-img" src={art.image} alt="" draggable={false} />
      <div className="art-slot" style={{ top: `${art.top}%`, height: `${art.bottom - art.top}%`, left: `${x - 36}%`, width: "72%" }}>
        <Words content={content} first={first} eventCount={eventCount} art={art} card={false} />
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
