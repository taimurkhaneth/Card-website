"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/amiri/arabic-400.css";
import "./truck.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** Chains and bells: a short bright jingle made in the browser. */
function bells(ctx: AudioContext | null) {
  if (!ctx) return;
  [0, .07, .15, .26].forEach((d, i) => {
    const t = ctx.currentTime + d, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = [1980, 2350, 1760, 2640][i];
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.22, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .45);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .5);
  });
}

/** The back of a painted truck with the couple's names on its panel. Tap and the dala drops open. */
function Opening({ site, onOpen, onDone }: { site: Site; onOpen: () => void; onDone: () => void }) {
  const T = site.truck!;
  const [stage, setStage] = useState<"closed" | "open" | "gone">("closed");
  const ctx = useRef<AudioContext | null>(null);
  const open = () => {
    if (stage !== "closed") return;
    try { ctx.current ??= new AudioContext(); } catch { /* no audio */ }
    bells(ctx.current); onOpen(); setStage("open");
    setTimeout(() => setStage("gone"), 1900); setTimeout(onDone, 2700);
  };
  const [x, y, w, h] = T.panel;
  return (
    <div className={`wt-open ${stage}`}>
      <button className="wt-truck-back" onClick={open} aria-label="Tap to open the dala">
        <img loading="lazy" decoding="async" src={T.open} alt="" className="wt-back-open" draggable={false} />
        <span className="wt-back-closed">
          <img loading="lazy" decoding="async" src={T.closed} alt="" draggable={false} />
          <span className="wt-panel" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` }}>
            <span className="wt-panel-top">Shaadi Mubarak</span>
            <span className="wt-panel-names">{site.groom}<i>&amp;</i>{site.bride}</span>
            <span className="wt-panel-ur" lang="ur">{site.urdu}</span>
          </span>
        </span>
      </button>
      <p className="wt-open-hint">Tap to open the dala</p>
    </div>
  );
}

function Plate({ e }: { e: SiteEvent }) {
  const d = at(e), f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", ...o });
  return (
    <div className="wt-plate" role="img" aria-label={dayLine(e)}>
      <span className="wt-plate-top">{e.name.toUpperCase()}</span>
      <span className="wt-plate-num">{f({ day: "2-digit" })}<i>·</i>{f({ month: "short" }).toUpperCase()}<i>·</i>{f({ year: "numeric" })}</span>
      <span className="wt-plate-ur" lang="ur">{e.urdu}</span>
    </div>
  );
}

function Stop({ site, e, n, last }: { site: Site; e: SiteEvent; n: number; last: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: .2 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <article ref={ref} className={`wt-stop ${on ? "on" : ""}`} id={`wt-${e.id}`}>
      <div className="wt-sign"><span className="wt-sign-k">Stop {n + 1}</span><span className="wt-sign-n">{e.name}</span></div>
      <div className="wt-card">
        {e.images[0] ? <figure className="wt-painting"><img src={e.images[0]} alt="" loading="lazy" decoding="async" /></figure>
          : <img loading="lazy" decoding="async" src={n % 2 ? site.truck!.peacock : site.truck!.roses} alt="" className="wt-motif" aria-hidden />}
        {e.urdu && <p className="wt-ev-urdu" lang="ur">{e.urdu}</p>}
        <h3 className="wt-ev-name">{e.name}</h3>
        <p className="wt-ev-date">{dayLine(e)}</p>
        <p className="wt-ev-line">{e.line}</p>
        <dl className="wt-facts">
          <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
          <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
          <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
        </dl>
        <div className="wt-actions">
          <button className="wt-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
          {e.map ? <a className="wt-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wt-small">Directions will be added once the venue is confirmed.</p>}
        </div>
      </div>
      {!last && <p className="wt-next" aria-hidden>Next stop ↓</p>}
    </article>
  );
}

export default function WeddingTruck({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const T = site.truck!;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [closed, setClosed] = useState(true);
  const [ride, setRide] = useState<"idle" | "go" | "open">(replies.length ? "open" : "idle");
  const music = useMusic(site.music);

  useEffect(() => { try { if (sessionStorage.getItem(`wt-in-${site.slug}`)) setClosed(false); } catch { /* private mode */ } }, [site]);
  useEffect(() => { document.documentElement.style.overflow = closed ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [closed]);
  const hop = () => { if (ride !== "idle") return; setRide("go"); setTimeout(() => setRide("open"), 1500); };
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[9]] : [];
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="wt" style={{ ["--border" as string]: `url(${T.border})` }}>
      {closed && <Opening site={site} onOpen={() => music.play()} onDone={() => { setClosed(false); try { sessionStorage.setItem(`wt-in-${site.slug}`, "1"); } catch { /* ignore */ } }} />}

      <main className="wt-col">
        <section className="wt-hero">
          <img loading="lazy" decoding="async" src={T.eyes} alt="" className="wt-eyes" aria-hidden />
          <p className="wt-ribbon">Shaadi Mubarak</p>
          <h1 className="wt-names"><span>{site.groom}</span><span className="wt-amp">&amp;</span><span>{site.bride}</span></h1>
          <p className="wt-urdu" lang="ur">{site.urdu}</p>
          <p className="wt-when">{rangeLine(events)} · {site.city.split(",")[0]}</p>
          <img loading="lazy" decoding="async" src={T.truck} alt="A painted Pakistani truck" className="wt-hero-truck" />
        </section>

        <section className="wt-box wt-welcome">
          {site.bismillah && <p className="wt-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          {family && <p className="wt-dear">Dear {family.name},</p>}
          <p className="wt-body">{site.intro}</p>
          <div className="wt-parents">
            {site.groomParents && <div><p className="wt-par">{site.groomParents}</p><p className="wt-of">on the wedding of their son, {site.groom}</p></div>}
            {site.brideParents && <div><p className="wt-par">{site.brideParents}</p><p className="wt-of">on the wedding of their daughter, {site.bride}</p></div>}
          </div>
          {family && <p className="wt-seats">{cap(NUM[family.seats] ?? String(family.seats))} {family.seats === 1 ? "seat" : "seats"} reserved for you</p>}
        </section>

        <section className="wt-box wt-day">
          <h2 className="wt-h2">The big day</h2>
          <Plate e={big} />
          <p className="wt-ev-line">{timeLine(big)} · {big.venue}</p>
          <Countdown to={at(big)} label={`Until the ${big.name}`} />
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wt-story">
            <h2 className="wt-h2 wt-h2-light">Our Story</h2>
            <p className="wt-sub-light">painted panel by panel</p>
            <div className="wt-panels">
              {site.story.map((m, i) => (
                <div key={m.year + m.place} className={`wt-side wt-side-${i % 4}`}>
                  <img loading="lazy" decoding="async" src={i % 2 ? T.peacock : T.roses} alt="" aria-hidden />
                  <p className="wt-tl-year">{m.year}</p>
                  <p className="wt-tl-place">{m.place}</p>
                  <p className="wt-tl-text">{m.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="wt-route" style={{ backgroundImage: `url(${T.road})` }}>
          <div className="wt-route-head">
            <h2 className="wt-h2 wt-h2-light">The shaadi route</h2>
            <p className="wt-sub-light">{family ? `${cap(NUM[events.length])} stops for the ${family.name}` : `${cap(NUM[events.length])} stops along the way`}</p>
          </div>
          {events.map((e, i) => <Stop key={e.id} site={site} e={e} n={i} last={i === events.length - 1} />)}
        </section>

        <section className="wt-box wt-reply" id="reply">
          <h2 className="wt-h2">Hop on board</h2>
          {by && <p className="wt-by">Kindly reply by {by}</p>}
          {family ? (
            ride !== "open" ? (
              <div className={`wt-ride ${ride}`}>
                <button className="wt-ride-btn" onClick={hop} aria-label="Tap the rickshaw to reply"><img loading="lazy" decoding="async" src={T.rickshaw} alt="" /></button>
                <p className="wt-small">Tap the rickshaw to reply</p>
              </div>
            ) : (
              <div className="wt-form">
                <p className="ws-body">Tell us who is coming to each stop, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </div>
            )
          ) : (
            <div className="wt-form">
              <p className="ws-body">Each invited family replies from their own link, which shows their stops and the seats kept for them.</p>
              {samples.length > 0 && (
                <div className="ws-samples">
                  <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                  <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} stops · {f.seats} seats</span></Link></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="wt-foot">
          <div className="wt-road-end"><img loading="lazy" decoding="async" src={T.truck} alt="" className="wt-drive" aria-hidden /></div>
          {site.closing && <p className="wt-closing">{site.closing}</p>}
          <p className="wt-sign-off">{site.groom} &amp; {site.bride}</p>
          <p className="wt-small wt-small-light">With love, the {fams} families</p>
          {site.sample && <p className="wt-small wt-small-light">Sample website. All names, families, dates, venues and the story are fictional.</p>}
          <Link href="/designs?f=website" className="wt-made">A Noor-e-Rasm wedding website</Link>
        </footer>
      </main>

      <button className={`wt-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
