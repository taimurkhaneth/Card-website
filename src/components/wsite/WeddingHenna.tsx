"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/amiri/arabic-400.css";
import "./henna.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** A bare hand: wherever the guest's finger moves, henna appears; then the whole pattern blooms from the palm. */
function Opening({ site, onStart, onDone }: { site: Site; onStart: () => void; onDone: () => void }) {
  const H = site.mehndi!;
  const box = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const img = useRef<HTMLImageElement | null>(null);
  const drawn = useRef(0), last = useRef<{ x: number; y: number } | null>(null), started = useRef(false);
  const [stage, setStage] = useState<"bare" | "drawing" | "bloom" | "done">("bare");

  useEffect(() => {
    const i = new Image(); i.src = H.henna; img.current = i;
    const fit = () => { const c = cv.current!, b = box.current!.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); c.width = b.width * d; c.height = b.height * d; };
    fit(); addEventListener("resize", fit); return () => removeEventListener("resize", fit);
  }, [H.henna]);

  const paint = (x: number, y: number, r: number) => {
    const c = cv.current!, x2 = c.getContext("2d")!, i = img.current;
    if (!i?.complete) return;
    x2.save(); x2.beginPath(); x2.arc(x, y, r, 0, Math.PI * 2); x2.clip(); x2.drawImage(i, 0, 0, c.width, c.height); x2.restore();
  };
  const bloom = () => {
    if (stage === "bloom" || stage === "done") return;
    setStage("bloom");
    const c = cv.current!, cx = H.centre[0] * c.width, cy = H.centre[1] * c.height, R = Math.hypot(c.width, c.height), t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - k, 3); paint(cx, cy, R * e); if (k < 1) requestAnimationFrame(step); else { setTimeout(() => setStage("done"), 1500); setTimeout(onDone, 2600); } };
    requestAnimationFrame(step);
  };
  const begin = () => { if (!started.current) { started.current = true; onStart(); } };
  const point = (e: React.PointerEvent) => { const b = cv.current!.getBoundingClientRect(), d = cv.current!.width / b.width; return { x: (e.clientX - b.left) * d, y: (e.clientY - b.top) * d }; };

  return (
    <div className={`wh-open ${stage}`} style={{ backgroundImage: `url(${H.paper})` }}>
      <p className="wh-open-hint">{stage === "bare" ? "Draw on the palm to begin" : stage === "drawing" ? "Keep going…" : " "}</p>
      <div ref={box} className="wh-open-hand" role="button" tabIndex={0} aria-label="Draw henna on the hand to open the invitation"
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); begin(); bloom(); } }}
        onPointerDown={e => { if (stage !== "bare" && stage !== "drawing") return; begin(); e.currentTarget.setPointerCapture(e.pointerId); last.current = point(e); setStage("drawing"); paint(last.current.x, last.current.y, cv.current!.width * .07); }}
        onPointerMove={e => {
          if (!last.current || stage !== "drawing") return;
          const p = point(e), d = Math.hypot(p.x - last.current.x, p.y - last.current.y), r = cv.current!.width * .07;
          for (let s = 0; s < d; s += r * .4) paint(last.current.x + (p.x - last.current.x) * s / d, last.current.y + (p.y - last.current.y) * s / d, r);
          drawn.current += d; last.current = p;
          if (drawn.current > cv.current!.width * 1.6) bloom();
        }}
        onPointerUp={() => { last.current = null; if (stage === "drawing" && drawn.current < cv.current!.width * .25) bloom(); else if (stage === "drawing") setTimeout(bloom, 500); }}>
        <img src={H.hand} alt="" draggable={false} />
        <canvas ref={cv} aria-hidden />
        <span className="wh-initials" style={{ left: `${H.centre[0] * 100}%`, top: `${H.centre[1] * 100}%` }} aria-hidden>{site.groom[0]}<i>&amp;</i>{site.bride[0]}</span>
        {stage === "bare" && <span className="wh-finger" aria-hidden />}
      </div>
      <p className="wh-open-names">{site.groom} <i>&amp;</i> {site.bride}</p>
    </div>
  );
}

/** At the Mehndi the groom searches for his name hidden in the bride's henna. Here the guest does. */
function FindName({ site, onFound }: { site: Site; onFound: () => void }) {
  const H = site.mehndi!;
  const [found, setFound] = useState(false);
  const [help, setHelp] = useState(false);
  useEffect(() => { const t = setTimeout(() => setHelp(true), 9000); return () => clearTimeout(t); }, []);
  const ok = () => { if (found) return; setFound(true); onFound(); };
  return (
    <div className={`wh-find ${found ? "found" : ""}`}>
      <div className="wh-find-art">
        <img src={H.mandala} alt="" />
        <button className="wh-hidden-name" onClick={ok} aria-label={`Find ${site.groom}'s name`}><span>{site.groom}</span></button>
      </div>
      {!found ? (
        <>
          <p className="wh-body">At every Mehndi the groom searches for his name, hidden in the bride&apos;s henna. Can you find <b>{site.groom}</b>?</p>
          {help && <button className="wh-link" onClick={ok}>Show me</button>}
        </>
      ) : <p className="wh-body wh-found-line">Found it. Here is the day it all leads to.</p>}
    </div>
  );
}

function Event({ site, e }: { site: Site; e: SiteEvent }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: .25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <article ref={ref} className={`wh-event ${on ? "on" : ""}`} id={`wh-${e.id}`}>
      {e.images[0] ? <figure className="wh-painting"><img src={e.images[0]} alt="" loading="lazy" decoding="async" /></figure>
        : <div className="wh-motif"><img src={site.mehndi!.paisley} alt="" /></div>}
      <div className="wh-ev-text">
        {e.urdu && <p className="wh-ev-urdu" lang="ur">{e.urdu}</p>}
        <h3 className="wh-ev-name">{e.name}</h3>
        <p className="wh-ev-date">{dayLine(e)}</p>
        <p className="wh-ev-line">{e.line}</p>
        <dl className="wh-facts">
          <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
          <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
          <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
        </dl>
        <div className="wh-actions">
          <button className="wh-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
          {e.map ? <a className="wh-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wh-small">Directions will be added once the venue is confirmed.</p>}
        </div>
      </div>
    </article>
  );
}

export default function WeddingHenna({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const H = site.mehndi!;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [closed, setClosed] = useState(true);
  const [found, setFound] = useState(false);
  const [fill, setFill] = useState<"idle" | "fill" | "open">(replies.length ? "open" : "idle");
  const music = useMusic(site.music);

  useEffect(() => { try { if (sessionStorage.getItem(`wh-in-${site.slug}`)) setClosed(false); } catch { /* private mode */ } }, [site]);
  useEffect(() => { document.documentElement.style.overflow = closed ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [closed]);
  const doFill = () => { if (fill !== "idle") return; setFill("fill"); setTimeout(() => setFill("open"), 1700); };
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[9]] : [];
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="wh" style={{ ["--paper" as string]: `url(${H.paper})` }}>
      {closed && <Opening site={site} onStart={() => music.play()} onDone={() => { setClosed(false); try { sessionStorage.setItem(`wh-in-${site.slug}`, "1"); } catch { /* ignore */ } }} />}

      <main className="wh-col">
        <section className="wh-hero">
          <div className="wh-hero-text">
            <h1 className="wh-names"><span>{site.groom}</span><span className="wh-amp">&amp;</span><span>{site.bride}</span></h1>
            <p className="wh-kicker">are getting married</p>
            <p className="wh-urdu" lang="ur">{site.urdu}</p>
            <p className="wh-when">{rangeLine(events)}<span aria-hidden> · </span>{site.city.split(",")[0]}</p>
          </div>
          <div className="wh-hero-hand" aria-hidden>
            <img src={H.henna} alt="" />
            <span className="wh-initials on" style={{ left: `${H.centre[0] * 100}%`, top: `${H.centre[1] * 100}%` }}>{site.groom[0]}<i>&amp;</i>{site.bride[0]}</span>
          </div>
        </section>

        <section className="wh-sec wh-welcome">
          {site.bismillah && <p className="wh-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          <p className="wh-ayah" lang="ar">وَخَلَقْنَاكُمْ أَزْوَاجًا</p>
          <p className="wh-ayah-en">“And We have created you in pairs.”</p>
          <p className="wh-small">Surah An-Naba 78:8, translated by Marmaduke Pickthall</p>
          <img src={H.vine} alt="" className="wh-vine" aria-hidden />
          {family && <p className="wh-dear">Dear {family.name},</p>}
          <p className="wh-body">{site.intro}</p>
          {site.groomParents && <><p className="wh-parents">{site.groomParents}</p><p className="wh-of">on the wedding of their son, {site.groom}</p></>}
          {site.groomParents && site.brideParents && <p className="wh-and" aria-hidden>&amp;</p>}
          {site.brideParents && <><p className="wh-parents">{site.brideParents}</p><p className="wh-of">on the wedding of their daughter, {site.bride}</p></>}
          {family && <p className="wh-seats">We have kept {NUM[family.seats] ?? family.seats} {family.seats === 1 ? "seat" : "seats"} for you.</p>}
        </section>

        <section className="wh-sec wh-day">
          <h2 className="wh-h2">Find the name</h2>
          <p className="wh-urdu-h" lang="ur">نام ڈھونڈیں</p>
          <FindName site={site} onFound={() => setFound(true)} />
          <div className={`wh-date ${found ? "on" : ""}`} aria-hidden={!found}>
            <p className="wh-kicker">The {big.name}</p>
            <p className="wh-big-date">{dayLine(big)}</p>
            <p className="wh-ev-line">{timeLine(big)} at {big.venue}</p>
            <Countdown to={at(big)} label={`Until the ${big.name}`} />
          </div>
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wh-sec wh-story">
            <h2 className="wh-h2">Our Story</h2>
            <p className="wh-urdu-h" lang="ur">ہماری کہانی</p>
            {site.story.map((m, i) => (
              <div key={m.year + m.place} className="wh-moment">
                {i > 0 && <img src={H.vine} alt="" className="wh-vine sm" aria-hidden />}
                <img src={H.paisley} alt="" className="wh-paisley" aria-hidden />
                <p className="wh-tl-year">{m.year}</p>
                <p className="wh-tl-place">{m.place}</p>
                <p className="wh-tl-text">{m.text}</p>
              </div>
            ))}
          </section>
        )}

        <section className="wh-sec wh-intro-events">
          <h2 className="wh-h2">The celebrations</h2>
          <p className="wh-urdu-h" lang="ur">تقریبات</p>
          <p className="wh-body">{family ? `${cap(NUM[events.length])} ${events.length === 1 ? "celebration" : "celebrations"}, and a place for the ${family.name} at each.` : `${cap(NUM[events.length])} celebrations, one after another.`}</p>
        </section>
        {events.map(e => <Event key={e.id} site={site} e={e} />)}

        <section className="wh-sec wh-reply" id="reply">
          <h2 className="wh-h2">Will you join us?</h2>
          {by && <p className="wh-by">Kindly reply by {by}</p>}
          {family ? (
            fill !== "open" ? (
              <div className={`wh-fill ${fill}`}>
                <button className="wh-fill-btn" onClick={doFill} aria-label="Tap the mandala to reply">
                  <img src={H.mandala} alt="" className="wh-fill-ghost" />
                  <img src={H.mandala} alt="" className="wh-fill-ink" />
                </button>
                <p className="wh-small">Tap the mandala to reply</p>
              </div>
            ) : (
              <div className="wh-form">
                <p className="ws-body">Please let us know for each celebration, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </div>
            )
          ) : (
            <div className="wh-form">
              <p className="ws-body">Each invited family replies from their own link, which shows the celebrations they are invited to and the seats kept for them.</p>
              {samples.length > 0 && (
                <div className="ws-samples">
                  <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                  <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} celebrations · {f.seats} seats</span></Link></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="wh-sec wh-foot">
          <img src={H.together} alt="The bride's hennaed hand resting in the groom's hand" className="wh-together" />
          {site.closing && <p className="wh-body"><em>{site.closing}</em></p>}
          <p className="wh-sign">{site.groom} &amp; {site.bride}</p>
          <p className="wh-small">With love, the {fams} families</p>
          {site.sample && <p className="wh-small">Sample website. All names, families, dates, venues and the story are fictional.</p>}
          <Link href="/designs?f=website" className="wh-made">A Noor-e-Rasm wedding website</Link>
        </footer>
      </main>

      <button className={`wh-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
