"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/amiri/arabic-400.css";
import "./lanterns.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];

/** One unlit lantern in the dark. A tap lights it, and it rises to reveal the night garden. */
function Opening({ site, onLight, onDone }: { site: Site; onLight: () => void; onDone: () => void }) {
  const N = site.night!;
  const [stage, setStage] = useState<"dark" | "lit" | "rise">("dark");
  const light = () => {
    if (stage !== "dark") return;
    onLight(); setStage("lit");
    setTimeout(() => setStage("rise"), 1400);
    setTimeout(onDone, 2700);
  };
  return (
    <div className={`wl-open ${stage}`}>
      <button className="wl-open-btn" onClick={light} aria-label="Tap to light the lantern">
        <span className="wl-chain" aria-hidden />
        <span className="wl-hang">
          <span className="wl-glow" aria-hidden />
          <img loading="lazy" decoding="async" src={N.unlit} alt="" className="wl-unlit" draggable={false} />
          <img loading="lazy" decoding="async" src={N.lit} alt="" className="wl-lit" draggable={false} />
        </span>
      </button>
      <p className="wl-open-hint">Tap to light the lantern</p>
    </div>
  );
}

/** Paper lanterns drifting up the sky behind everything. */
function Floaters({ src }: { src: string }) {
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const r = (n: number) => { const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280; return x - Math.floor(x); };
    const f = (n: number) => Math.round(n * 100) / 100;
    return { left: f(4 + r(1) * 88), size: f(18 + r(2) * 34), dur: f(22 + r(3) * 20), delay: f(-r(4) * 40), sway: f(8 + r(5) * 18), o: f(.55 + r(6) * .4) };
  }), []);
  return (
    <div className="wl-floaters" aria-hidden>
      {items.map((f, i) => (
        <span key={i} style={{ left: `${f.left}%`, width: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s`, opacity: f.o, ["--sway" as string]: `${f.sway}px` }}>
          <img loading="lazy" decoding="async" src={src} alt="" />
        </span>
      ))}
    </div>
  );
}

/** The couple's initials drawn in starlight once they come into view. */
function Initials({ site }: { site: Site }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: .5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const stars = [[12, 30], [30, 12], [52, 22], [70, 8], [88, 26], [20, 78], [80, 82], [95, 55], [5, 58]];
  return (
    <svg ref={ref} className={`wl-initials ${on ? "on" : ""}`} viewBox="0 0 100 60" role="img" aria-label={`${site.groom[0]} and ${site.bride[0]}`}>
      {stars.map(([x, y], i) => <circle key={i} cx={x} cy={y * .6} r={.7} className="wl-star" style={{ animationDelay: `${i * .25}s` }} />)}
      <text x="50" y="40" textAnchor="middle">{site.groom[0]}<tspan dx="2" className="wl-amp">&amp;</tspan><tspan dx="2">{site.bride[0]}</tspan></text>
    </svg>
  );
}

function EventLantern({ site, e }: { site: Site; e: SiteEvent }) {
  const ref = useRef<HTMLElement>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => setLit(x.isIntersecting), { rootMargin: "-30% 0px -30% 0px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <article ref={ref} className={`wl-event ${lit ? "lit" : ""}`} id={`wl-${e.id}`}>
      {e.images[0] && <img loading="lazy" decoding="async" src={site.night!.lit} alt="" className="wl-ev-lamp" aria-hidden />}
      {e.images[0] ? <figure className="wl-painting"><img src={e.images[0]} alt="" loading="lazy" decoding="async" /></figure>
        : <div className="wl-big-lamp" aria-hidden><span /><img loading="lazy" decoding="async" src={site.night!.lit} alt="" /></div>}
      <div className="wl-panel wl-ev-text">
        {e.urdu && <p className="wl-ev-urdu" lang="ur">{e.urdu}</p>}
        <h3 className="wl-ev-name">{e.name}</h3>
        <p className="wl-ev-date">{dayLine(e)}</p>
        <p className="wl-ev-line">{e.line}</p>
        <dl className="wl-facts">
          <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
          <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
          <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
        </dl>
        <div className="wl-actions">
          <button className="wl-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
          {e.map ? <a className="wl-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wl-small">Directions will be added once the venue is confirmed.</p>}
        </div>
      </div>
    </article>
  );
}

export default function WeddingLanterns({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const N = site.night!;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [dark, setDark] = useState(true);
  const [mine, setMine] = useState<"idle" | "rise" | "open">(replies.length ? "open" : "idle");
  const music = useMusic(site.music);

  useEffect(() => { try { if (sessionStorage.getItem(`wl-in-${site.slug}`)) setDark(false); } catch { /* private mode */ } }, [site]);
  useEffect(() => { document.documentElement.style.overflow = dark ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [dark]);
  const lightMine = () => { if (mine !== "idle") return; setMine("rise"); setTimeout(() => setMine("open"), 2200); };
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[9]] : [];
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="wl">
      <div className="wl-blur" style={{ backgroundImage: `url(${N.garden})` }} aria-hidden />
      <div className="wl-scene" style={{ backgroundImage: `url(${N.garden})` }} aria-hidden />
      <Floaters src={N.sky} />
      {dark && <Opening site={site} onLight={() => music.play()} onDone={() => { setDark(false); try { sessionStorage.setItem(`wl-in-${site.slug}`, "1"); } catch { /* ignore */ } }} />}

      <main className="wl-col">
        <section className="wl-hero">
          <img loading="lazy" decoding="async" src={N.frame} alt="" className="wl-frame" aria-hidden />
          <div className="wl-hero-text">
            <h1 className="wl-names"><span>{site.groom}</span><span className="wl-amp-big">&amp;</span><span>{site.bride}</span></h1>
            <p className="wl-kicker">are getting married</p>
            <p className="wl-urdu" lang="ur">{site.urdu}</p>
            <p className="wl-when">{rangeLine(events)}<span aria-hidden> · </span>{site.city.split(",")[0]}</p>
          </div>
          <a href="#wl-welcome" className="wl-cue">Scroll<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
        </section>

        <section className="wl-panel wl-welcome" id="wl-welcome">
          {site.bismillah && <p className="wl-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          <p className="wl-ayah" lang="ar">اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ</p>
          <p className="wl-ayah-en">“Allah is the Light of the heavens and the earth.”</p>
          <p className="wl-small">Surah An-Nur 24:35, translated by Marmaduke Pickthall</p>
          <span className="wl-rule" aria-hidden />
          {family && <p className="wl-dear">Dear {family.name},</p>}
          <p className="wl-body">{site.intro}</p>
          {site.groomParents && <><p className="wl-parents">{site.groomParents}</p><p className="wl-of">on the wedding of their son, {site.groom}</p></>}
          {site.groomParents && site.brideParents && <p className="wl-and" aria-hidden>&amp;</p>}
          {site.brideParents && <><p className="wl-parents">{site.brideParents}</p><p className="wl-of">on the wedding of their daughter, {site.bride}</p></>}
          {family && <p className="wl-seats">We have kept {NUM[family.seats] ?? family.seats} {family.seats === 1 ? "seat" : "seats"} for you.</p>}
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wl-panel wl-story">
            <h2 className="wl-h2">Our Story</h2>
            <p className="wl-urdu-h" lang="ur">ہماری کہانی</p>
            <p className="wl-body"><em>Told in four nights.</em></p>
            <ol className="wl-timeline">
              {site.story.map(m => (
                <li key={m.year + m.place}>
                  <p className="wl-tl-year">{m.year}</p>
                  <p className="wl-tl-place">{m.place}</p>
                  <p className="wl-tl-text">{m.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="wl-panel wl-day">
          <Initials site={site} />
          <p className="wl-kicker">The {big.name}</p>
          <p className="wl-big-date">{dayLine(big)}</p>
          <p className="wl-ev-line">{timeLine(big)} at {big.venue}</p>
          <Countdown to={at(big)} label={`Until the ${big.name}`} />
        </section>

        <section className="wl-intro-events">
          <h2 className="wl-h2">The celebrations</h2>
          <p className="wl-urdu-h" lang="ur">تقریبات</p>
          <p className="wl-body">{family ? `${NUM[events.length][0].toUpperCase()}${NUM[events.length].slice(1)} ${events.length === 1 ? "night" : "nights"}, and a lantern lit for the ${family.name} at each.` : `${NUM[events.length][0].toUpperCase()}${NUM[events.length].slice(1)} nights of celebration.`}</p>
        </section>
        {events.map(e => <EventLantern key={e.id} site={site} e={e} />)}

        <section className="wl-reply" id="reply">
          <figure className="wl-painting wl-ending"><img src={N.ending} alt="The bride and groom releasing a lantern into a night sky full of lanterns" loading="lazy" /></figure>
          <div className="wl-panel">
            <h2 className="wl-h2">Light a lantern for us</h2>
            {by && <p className="wl-by">Kindly reply by {by}</p>}
            {family ? (
              mine !== "open" ? (
                <div className={`wl-mine ${mine}`}>
                  <button className="wl-mine-btn" onClick={lightMine} aria-label="Light your lantern to reply">
                    <img loading="lazy" decoding="async" src={N.sky} alt="" />
                    <span className="wl-mine-name">{family.name}</span>
                  </button>
                  <p className="wl-small">Tap your lantern to light it and reply</p>
                </div>
              ) : (
                <div className="wl-form">
                  <p className="ws-body">Please let us know for each night, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                  <Rsvp site={site} family={family} events={events} initial={replies} />
                </div>
              )
            ) : (
              <div className="wl-form">
                <p className="ws-body">Each invited family replies from their own link, which shows the nights they are invited to and the seats kept for them.</p>
                {samples.length > 0 && (
                  <div className="ws-samples">
                    <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                    <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} nights · {f.seats} seats</span></Link></li>)}</ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <footer className="wl-foot">
          {site.closing && <p className="wl-body"><em>{site.closing}</em></p>}
          <p className="wl-sign">{site.groom} &amp; {site.bride}</p>
          <p className="wl-small">With love, the {fams} families</p>
          {site.sample && <p className="wl-small">Sample website. All names, families, dates, venues and the story are fictional.</p>}
          <Link href="/designs?f=website" className="wl-made">A Noor-e-Rasm wedding website</Link>
        </footer>
      </main>

      <button className={`wl-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
