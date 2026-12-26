"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { Ambient } from "@/components/invite/Ambient";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/imperial-script/400.css";
import "@fontsource/petit-formal-script/400.css";
import "@fontsource/rouge-script/400.css";
import "@fontsource/luxurious-script/400.css";
import "@fontsource/alex-brush/400.css";
import "@fontsource/parisienne/400.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/pinyon-script/400.css";
import "@fontsource/gilda-display/400.css";
import "@fontsource/marcellus/400.css";
import "@fontsource/allura/400.css";
import "@fontsource/cormorant-garamond/500.css";
import { markOpening, seenOpening } from "./kids";
import "./map.css";
import "./openfx.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** A folded map sealed with wax. Tap the seal and the two halves open onto the city. */
function Opening({ site, onOpen, onDone }: { site: Site; onOpen: () => void; onDone: () => void }) {
  const C = site.cityMap!;
  const [stage, setStage] = useState<"shut" | "open" | "gone">("shut");
  const open = () => { if (stage !== "shut") return; onOpen(); setStage("open"); const t = C.cartBox ? 1000 : 0; setTimeout(() => setStage("gone"), 1700 + t); setTimeout(onDone, 2500 + t); };
  return (
    <div className={`wm-open ${stage} ${C.openKind ? `wm-o-${C.openKind}` : ""}`}>
      <img loading="lazy" decoding="async" src={C.map} alt="" className="wm-open-under" aria-hidden />
      <button className="wm-folded" onClick={open} aria-label="Tap to open the map">
        {C.cartBox ? <span className="wm-cover"><img src={C.folded} alt="" />
          {C.fx && <span className="wm-amb" aria-hidden><Ambient theme={C.fx} /></span>}
          {C.openProps?.map((p, i) => (
            <span key={i} className="wy-lk-prop" style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%` }}>
              <img src={p.img} alt="" draggable={false} className={`lk-idle-${p.idle ?? "none"} lk-go-${p.go ?? "none"}`} style={p.delay ? (["enter", "glide", "bloom"].includes(p.idle ?? "") ? { ["--d" as string]: `${p.delay}s` } : { animationDelay: `${p.delay}s` }) as CSSProperties : undefined} />
            </span>
          ))}
        </span> : <>
        <span className="wm-half l"><img loading="lazy" decoding="async" src={C.folded} alt="" /></span>
        <span className="wm-half r"><img loading="lazy" decoding="async" src={C.folded} alt="" /></span></>}
      </button>
      <p className="wm-open-hint">{C.hint?.[0] ?? "A map to our wedding"}<br /><span>{C.hint?.[1] ?? "Tap the seal to open"}</span></p>
      {C.cartBox && <p className="wm-open-names" aria-hidden>{site.groom} &amp; {site.bride}</p>}
    </div>
  );
}

/** The illustrated city with venues, a dotted route, and a camera that flies to the current venue. */
function CityMap({ site, events, active, showAll }: { site: Site; events: SiteEvent[]; active: number; showAll: boolean }) {
  const C = site.cityMap!;
  // venues in the order the guest visits them (repeat visits share one pin)
  const stops = useMemo(() => {
    const seen: string[] = [];
    events.forEach(e => { if (e.spot && !seen.includes(e.spot)) seen.push(e.spot); });
    return seen;
  }, [events]);
  const cur = events[active]?.spot;
  const reached = cur ? stops.indexOf(cur) : -1;
  const pts = stops.map(k => C.spots[k]);
  const d = pts.map((p, i) => {
    if (!i) return `M${p.x} ${p.y}`;
    const q = pts[i - 1], mx = (p.x + q.x) / 2 + (i % 2 ? 9 : -9), my = (p.y + q.y) / 2;
    return `Q${mx} ${my} ${p.x} ${p.y}`;
  }).join(" ");
  const seg = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);
  useEffect(() => { if (seg.current) setLen(seg.current.getTotalLength()); }, [d]);
  // fraction of the route drawn, by the venue reached
  const frac = showAll || reached < 0 ? 1 : stops.length < 2 ? 1 : reached / (stops.length - 1);
  const focus = !showAll && cur ? C.spots[cur] : null;
  const z = focus ? 1.7 : 1;
  const lim = (1 - 1 / z) * 50 - 1, clamp = (v: number) => Math.max(-lim, Math.min(lim, v));
  const tx = focus ? clamp(50 - focus.x) : 0, ty = focus ? clamp(50 - focus.y) : 0;
  return (
    <div className="wm-map">
      <div className="wm-cam" style={{ transform: `scale(${z}) translate(${tx}%, ${ty}%)` }}>
        <img loading="lazy" decoding="async" src={C.map} alt="An illustrated map of the city with the wedding venues marked" className="wm-map-img" />
        <svg className="wm-route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path ref={seg} d={d} fill="none" stroke="transparent" />
          <path d={d} fill="none" className="wm-route-line" style={{ strokeDasharray: `${len * frac} ${len}`, transition: "stroke-dasharray 1.2s ease" }} vectorEffect="non-scaling-stroke" />
        </svg>
        {stops.map((k, i) => {
          const s = C.spots[k], on = showAll || i <= reached;
          return (
            <div key={k} className={`wm-spot ${on ? "on" : ""} ${k === cur && !showAll ? "cur" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <img loading="lazy" decoding="async" src={s.icon} alt="" className="wm-icon" />
              <img loading="lazy" decoding="async" src={C.pin} alt="" className="wm-pin" />
              <span className="wm-label">{s.name}</span>
            </div>
          );
        })}
      </div>
      <img loading="lazy" decoding="async" src={C.compass} alt="" className="wm-compass" aria-hidden />
    </div>
  );
}

function Stop({ site, e, i, onSeen }: { site: Site; e: SiteEvent; i: number; onSeen: (i: number) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) onSeen(i); }, { rootMargin: "-45% 0px -45% 0px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [i, onSeen]);
  const spot = e.spot ? site.cityMap!.spots[e.spot] : null;
  return (
    <article ref={ref} className="wm-stop" id={`wm-${e.id}`}>
      <p className="wm-stop-k">Stop {i + 1}{spot ? ` · ${spot.name}` : ""}</p>
      {e.images[0] && <figure className="wm-painting"><img src={e.images[0]} alt="" loading="lazy" decoding="async" /></figure>}
      {e.urdu && <p className="wm-ev-urdu" lang="ur">{e.urdu}</p>}
      <h3 className="wm-ev-name">{e.name}</h3>
      <p className="wm-ev-date">{dayLine(e)}</p>
      <p className="wm-ev-line">{e.line}</p>
      <dl className="wm-facts">
        <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
        <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
        <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
      </dl>
      <div className="wm-actions">
        <button className="wm-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="wm-btn" href={e.map} target="_blank" rel="noopener noreferrer">Open in Maps</a> : <p className="wm-small">A Google Maps link will be added once the venue is confirmed.</p>}
      </div>
    </article>
  );
}

export default function WeddingMap({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const C = site.cityMap!;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [shut, setShut] = useState(true);
  const [active, setActive] = useState(-1);
  const [pass, setPass] = useState<"idle" | "tear" | "open">(replies.length ? "open" : "idle");
  const music = useMusic(site.music);
  const journey = useRef<HTMLElement>(null);
  const [inJourney, setInJourney] = useState(false);

  useEffect(() => { if (seenOpening(`wm-in-${site.slug}`)) setShut(false); }, [site]);
  useEffect(() => { document.documentElement.style.overflow = shut ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [shut]);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => setInJourney(x.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    if (journey.current) io.observe(journey.current);
    return () => io.disconnect();
  }, []);
  const tear = () => { if (pass !== "idle") return; setPass("tear"); setTimeout(() => setPass("open"), 1100); };
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[9]] : [];
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className={`wm ${C.cartBox ? "wm-tall" : ""}`} style={C.vars as CSSProperties | undefined}>
      {shut && <Opening site={site} onOpen={() => music.play()} onDone={() => { setShut(false); markOpening(`wm-in-${site.slug}`); }} />}

      <main className="wm-col">
        <section className="wm-hero">
          <div className="wm-cartouche">
            <img loading="lazy" decoding="async" src={C.cartouche} alt="" aria-hidden />
            {C.fx && <div className="wm-amb" aria-hidden><Ambient theme={C.fx} /></div>}
            <div className="wm-cart-text" style={C.cartBox ? { left: `${C.cartBox[0]}%`, top: `${C.cartBox[1]}%`, right: `${100 - C.cartBox[2]}%`, bottom: `${100 - C.cartBox[3]}%`, ["--nlen" as string]: Math.max(site.groom.length + site.bride.length + 2, 8) } as CSSProperties : undefined}>
              <h1 className="wm-names"><span>{site.groom}</span><i>&amp;</i><span>{site.bride}</span></h1>
              <p className="wm-urdu" lang="ur">{site.urdu}</p>
            </div>
          </div>
          <p className="wm-kicker">{C.kicker ?? "are getting married"}</p>
          <p className="wm-when">{rangeLine(events)} · {site.city.split(",")[0]}</p>
          <div className="wm-hero-map"><img loading="lazy" decoding="async" src={C.map} alt="" aria-hidden /><img loading="lazy" decoding="async" src={C.balloon} alt="" className="wm-balloon" aria-hidden /></div>
        </section>

        <section className="wm-box wm-welcome">
          {site.bismillah && <p className="wm-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          {family && <p className="wm-dear">Dear {family.name},</p>}
          <p className="wm-body">{site.intro}</p>
          {site.groomParents && <><p className="wm-par">{site.groomParents}</p><p className="wm-of">on the wedding of their son, {site.groom}</p></>}
          {site.groomParents && site.brideParents && <p className="wm-and" aria-hidden>&amp;</p>}
          {site.brideParents && <><p className="wm-par">{site.brideParents}</p><p className="wm-of">on the wedding of their daughter, {site.bride}</p></>}
          {family && <p className="wm-seats">{cap(NUM[family.seats] ?? String(family.seats))} {family.seats === 1 ? "seat" : "seats"} reserved for you</p>}
        </section>

        <section className="wm-box wm-day">
          <img loading="lazy" decoding="async" src={C.balloon} alt="" className="wm-day-balloon" aria-hidden />
          <h2 className="wm-h2">The big day</h2>
          <p className="wm-big-date">{dayLine(big)}</p>
          <p className="wm-ev-line">{big.name} · {timeLine(big)} · {big.venue}</p>
          <Countdown to={at(big)} label={`Until the ${big.name}`} />
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wm-box wm-story">
            <h2 className="wm-h2">Our Story</h2>
            <p className="wm-sub">four places on the map that led us here</p>
            <ol className="wm-legend">
              {site.story.map((m, i) => (
                <li key={m.year + m.place}>
                  <span className="wm-legend-n" aria-hidden>{i + 1}</span>
                  <div><p className="wm-tl-year">{m.year} <span>· {m.place}</span></p><p className="wm-tl-text">{m.text}</p></div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section ref={journey} className="wm-journey">
          <div className="wm-journey-head">
            <h2 className="wm-h2">The journey</h2>
            <p className="wm-sub">{family ? `${cap(NUM[events.length])} stops for the ${family.name}. Scroll, and the map follows.` : `${cap(NUM[events.length])} stops across the city. Scroll, and the map follows.`}</p>
          </div>
          <div className="wm-sticky"><CityMap site={site} events={events} active={active} showAll={!inJourney || active < 0} /></div>
          <div className="wm-stops">{events.map((e, i) => <Stop key={e.id} site={site} e={e} i={i} onSeen={setActive} />)}</div>
        </section>

        <section className="wm-box wm-reply" id="reply">
          <h2 className="wm-h2">Your guest pass</h2>
          {by && <p className="wm-by">Kindly reply by {by}</p>}
          {family ? (
            pass !== "open" ? (
              <div className={`wm-pass ${pass}`}>
                <button className="wm-ticket" onClick={tear} aria-label="Tap your guest pass to reply">
                  <span className="wm-ticket-main">
                    <span className="wm-ticket-k">Admit</span>
                    <span className="wm-ticket-name">{family.name}</span>
                    <span className="wm-ticket-k">{family.seats} {family.seats === 1 ? "guest" : "guests"} · {events.length} {events.length === 1 ? "stop" : "stops"}</span>
                  </span>
                  <span className="wm-ticket-stub"><span>{site.groom[0]}&amp;{site.bride[0]}</span></span>
                </button>
                <p className="wm-small">Tap your pass to reply</p>
              </div>
            ) : (
              <div className="wm-form">
                <p className="ws-body">Let us know for each stop, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </div>
            )
          ) : (
            <div className="wm-form">
              <p className="ws-body">Each invited family replies from their own link, with a guest pass showing their stops and seats.</p>
              {samples.length > 0 && (
                <div className="ws-samples">
                  <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                  <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} stops · {f.seats} seats</span></Link></li>)}</ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="wm-foot">
          <img loading="lazy" decoding="async" src={C.compass} alt="" className="wm-foot-compass" aria-hidden />
          {site.closing && <p className="wm-body"><em>{site.closing}</em></p>}
          <p className="wm-sign">{site.groom} &amp; {site.bride}</p>
          <p className="wm-small">With love, the {fams} families</p>
          {site.sample && <p className="wm-small">Sample Dawatnama. All names, families, dates, venues and the story are fictional.</p>}
          <Link href="/designs?f=sample" className="wm-made">A Noor-e-Rasm wedding Dawatnama</Link>
        </footer>
      </main>

      <button className={`wm-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
