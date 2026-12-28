"use client";
/* eslint-disable @next/next/no-img-element */
/* "Film" Dawatnama: one cinematic film behind a narrow column of cards. The film plays forward and back as
   the guest scrolls; each part of the page owns a stretch of it. Without a film file, the stills crossfade
   with a slow zoom instead. Opens on a wax-sealed card the guest taps to break. */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, dayLine, downloadIcs, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "./film.css";

type Part = { id: string; label: string; t: [number, number]; h: number; shade: "none" | "top" | "bot" | "all" };

const pad = (n: number) => String(n).padStart(2, "0");
const mapUrl = (venue: string, city: string, map?: string) => map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue}, ${city}`)}`;

function Orn() {
  return (
    <svg className="wf-orn" viewBox="0 0 150 16" fill="none" stroke="#A9843F" strokeWidth="1" aria-hidden>
      <path d="M2 8h52M96 8h52" /><path d="M75 1l7 7-7 7-7-7z" fill="#D9B56C" stroke="none" />
      <circle cx="60" cy="8" r="2" fill="#A9843F" stroke="none" /><circle cx="90" cy="8" r="2" fill="#A9843F" stroke="none" />
    </svg>
  );
}

function Count({ to, name, note }: { to: Date; name: string; note: string }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => { const t = () => setN(Math.max(0, to.getTime() - Date.now())); t(); const i = setInterval(t, 1000); return () => clearInterval(i); }, [to]);
  const v = n ?? 0;
  const cells: [string, string][] = [[String(Math.floor(v / 864e5)), "Days"], [pad(Math.floor(v / 36e5) % 24), "Hours"], [pad(Math.floor(v / 6e4) % 60), "Min"], [pad(Math.floor(v / 1e3) % 60), "Sec"]];
  return (
    <>
      <p className="wf-k wf-rv">Counting the days</p>
      <h2 className="wf-ttl wf-rv">until {name}</h2>
      <div className="wf-cd wf-rv" role="timer" aria-live="off">
        {cells.map(([a, b]) => <div key={b} className="wf-tile"><b>{n === null ? "–" : a}</b><small>{b}</small></div>)}
      </div>
      <p className="wf-note wf-rv">{note}</p>
    </>
  );
}

export default function WeddingFilm({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const film = site.film!;
  const events = useMemo(() => (family ? site.events.filter(e => family.events.includes(e.id)) : site.events), [site, family]);
  const music = useMusic(site.music);

  const parts: Part[] = useMemo(() => {
    const last = film.events[film.events.length - 1];
    const hold = (t: [number, number]): [number, number] => [t[1], t[1] + .01];
    return [
      { id: "home", label: "Welcome", t: film.hero, h: 190, shade: "none" },
      { id: "letter", label: "Invitation", t: film.letter, h: 190, shade: "none" },
      { id: "countdown", label: "Countdown", t: film.count, h: 150, shade: "none" },
      ...events.map((e, i) => ({ id: e.id, label: e.name, t: film.events[i] ?? hold(last), h: 210, shade: (i % 2 ? "bot" : "top") as Part["shade"] })),
      { id: "dress", label: "Dress code", t: hold(last), h: 150, shade: "all" },
      { id: "rsvp", label: "RSVP", t: hold(last), h: 0, shade: "all" },
      { id: "closing", label: "Farewell", t: film.end, h: 170, shade: "none" },
    ];
  }, [events, film]);

  const [opened, setOpened] = useState(false);
  const [breaking, setBreaking] = useState(false);
  const [active, setActive] = useState(0);
  const [shownStill, setShownStill] = useState(film.stills[0][1]);
  const [prevStill, setPrevStill] = useState<string | null>(null);
  const [vOn, setVOn] = useState(false);
  const vRef = useRef<HTMLVideoElement>(null);
  const ambRef = useRef<HTMLCanvasElement>(null);
  const secs = useRef<(HTMLElement | null)[]>([]);
  const ready = useRef(false);
  const stillRef = useRef(film.stills[0][1]);

  // The film can finish loading before this script runs, so check its state as well as listening for it.
  useEffect(() => {
    const v = vRef.current; if (!v || !film.src) return;
    const ok = () => { ready.current = true; setVOn(true); };
    const bad = () => { ready.current = false; setVOn(false); };
    if (v.readyState >= 2) ok();
    v.addEventListener("loadeddata", ok); v.addEventListener("error", bad);
    return () => { v.removeEventListener("loadeddata", ok); v.removeEventListener("error", bad); };
  }, [film.src]);

  const next = useMemo(() => events.find(e => at(e).getTime() > Date.now()) ?? events[events.length - 1], [events]);

  // Reveal each part as it comes on screen.
  useEffect(() => {
    if (!opened) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: .08 });
    secs.current.forEach(s => s && io.observe(s));
    return () => io.disconnect();
  }, [opened, parts.length]);

  // Film: scroll position → time in the film. Stills mode crossfades instead.
  useEffect(() => {
    if (!opened) return;
    const v = vRef.current, amb = ambRef.current?.getContext("2d");
    let cur = 0, lastSeek = -1, raf = 0, lastT = performance.now(), lastAmb = 0, idx = -1;
    const still = (t: number) => { let s = film.stills[0][1]; for (const [tt, n] of film.stills) if (t >= tt - .01) s = n; return s; };
    const target = () => {
      const y = window.scrollY, vh = window.innerHeight; let i = 0;
      secs.current.forEach((s, k) => { if (s && s.offsetTop <= y + vh * .35) i = k; });
      const s = secs.current[i]; if (!s) return 0;
      if (i !== idx) { idx = i; setActive(i); }
      const [t0, t1] = parts[i].t, p = Math.min(1, Math.max(0, (y - s.offsetTop) / Math.max(1, s.offsetHeight - vh)));
      return t0 + (t1 - t0) * p;
    };
    const frame = (now: number) => {
      const dt = Math.min(.1, (now - lastT) / 1000); lastT = now;
      const tg = target(); cur += (tg - cur) * Math.min(1, dt * 7); if (Math.abs(tg - cur) < .005) cur = tg;
      if (v && ready.current) {
        if (!v.seeking && Math.abs(cur - lastSeek) > 1 / 60) { try { v.currentTime = Math.min((v.duration || 30) - .05, cur); lastSeek = cur; } catch { /* not seekable yet */ } }
      } else {
        const s = still(cur);
        if (s !== stillRef.current) { setPrevStill(stillRef.current); stillRef.current = s; setShownStill(s); }
      }
      if (amb && now - lastAmb > 160 && window.innerWidth > window.innerHeight * .6) {
        lastAmb = now;
        const src = v && ready.current ? v : document.querySelector<HTMLImageElement>(".wf-still.on");
        try { if (src) amb.drawImage(src, 0, 0, 36, 64); } catch { /* not drawable yet */ }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [opened, parts, film.stills]);

  function open() {
    if (breaking) return;
    setBreaking(true);
    music.play();
    const v = vRef.current;
    if (v && film.src) { const p = v.play(); if (p) p.then(() => v.pause()).catch(() => {}); }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => { setOpened(true); window.scrollTo(0, 0); }, reduce ? 0 : 1100);
  }

  const greet = family ? `Dear ${family.name},` : "Dear Friends & Family,";
  const sh = parts[active]?.shade ?? "none";
  const reg = (i: number) => (el: HTMLElement | null) => { secs.current[i] = el; };
  const samples = site.sample && !family ? [site.families[0], site.families[3], site.families[8]].filter(Boolean) : [];
  let n = 0;

  return (
    <div className={`wf ${opened ? "wf-open" : ""}`}>
      <div className="wf-amb" aria-hidden><canvas ref={ambRef} width={36} height={64} /></div>
      <div className="wf-stage" aria-hidden>
        {prevStill && <img key={`p-${prevStill}`} src={prevStill} alt="" className="wf-still off" />}
        <img key={shownStill} src={shownStill} alt="" className="wf-still on" />
        {film.src && <video ref={vRef} src={film.src} muted playsInline preload="auto" disablePictureInPicture className={vOn ? "on" : ""} />}
        <div className={`wf-shade all ${sh === "all" ? "on" : ""}`} /><div className={`wf-shade top ${sh === "top" ? "on" : ""}`} /><div className={`wf-shade bot ${sh === "bot" ? "on" : ""}`} />
        <div className="wf-grain" />
      </div>

      {!opened && (
        <div className={`wf-gate ${breaking ? "go" : ""}`}>
          <img src={film.seal} alt="" className="wf-gate-bg" />
          <div className="wf-gate-shade" />
          <div className="wf-gate-top">
            {site.bismillah && <p className="wf-bis" data-ur-skip>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
            <p className="wf-gate-k">{family ? `For the ${family.name}` : "You are invited"}</p>
            <p className="wf-gate-names">{site.bride} <i>&amp;</i> {site.groom}</p>
          </div>
          <button className="wf-seal" onClick={open} aria-label="Break the seal to open the invitation">
            <span className="wf-seal-ring" aria-hidden /><span className="wf-seal-ring two" aria-hidden />
          </button>
          <p className="wf-gate-hint">Tap the seal to open</p>
        </div>
      )}

      <main className="wf-col" aria-hidden={!opened}>
        <section ref={reg(n)} data-i={n++} id="home" style={{ minHeight: "190svh" }}>
          <div className="wf-pin"><div className="wf-card">
            {site.bismillah && <p className="wf-bis wf-rv" data-ur-skip>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
            <p className="wf-lead wf-rv">{site.intro || "Together with their families, we joyfully invite you to the wedding of"}</p>
            <h1 className="wf-names wf-rv"><span>{site.bride}</span><i>and</i><span>{site.groom}</span></h1>
            <Orn />
            {film.tagline && <p className="wf-sub wf-rv">{film.tagline}</p>}
            <p className="wf-dates wf-rv">{events.map(e => <span key={e.id}>{at(e).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "short" })}</span>)}</p>
            {(site.brideParents || site.groomParents) && <p className="wf-hosts wf-rv">{[site.brideParents, site.groomParents].filter(Boolean).join(" · ")}</p>}
          </div></div>
        </section>

        <section ref={reg(n)} data-i={n++} id="letter" style={{ minHeight: "190svh" }}>
          <div className="wf-pin"><div className="wf-card">
            <p className="wf-k wf-rv">{site.bride} &amp; {site.groom}</p>
            <p className="wf-dear wf-rv">{greet}</p>
            {film.note && <p className="wf-letter wf-rv">{film.note}</p>}
            <p className="wf-sign wf-rv">With love, the {site.brideFamily.replace(" Family", "")} &amp; {site.groomFamily.replace(" Family", "")} families</p>
            <nav className="wf-chips wf-rv" aria-label="Jump to">
              {events.map(e => <a key={e.id} className="wf-chip" href={`#${e.id}`}>{e.name}</a>)}<a className="wf-chip" href="#rsvp">RSVP</a>
            </nav>
          </div></div>
        </section>

        <section ref={reg(n)} data-i={n++} id="countdown" style={{ minHeight: "150svh" }}>
          <div className="wf-pin"><div className="wf-card">
            <Count to={at(next)} name={next.name} note={`${dayLine(next)} · ${next.venue.split(",")[0]}`} />
          </div></div>
        </section>

        {events.map((e, i) => (
          <section key={e.id} ref={reg(n)} data-i={n++} id={e.id} className={`wf-ev ${i % 2 ? "bottom" : ""}`} style={{ minHeight: "210svh" }}>
            <div className="wf-pin">
              <p className="wf-num wf-rv">{pad(i + 1)} / {pad(events.length)}{e.line ? ` · ${e.line}` : ""}</p>
              <h2 className="wf-rv">{e.name}</h2>
              {e.urdu && <p className="wf-ur wf-rv" lang="ur" data-ur-skip>{e.urdu}</p>}
              <p className="wf-when wf-rv"><b>{dayLine(e)}</b> · {timeLine(e)} onwards</p>
              <div className="wf-rv"><p className="wf-where">{e.venue}</p><p className="wf-addr">{e.city}</p></div>
              <div className="wf-btns wf-rv">
                <a className="wf-btn gold" href={mapUrl(e.venue, e.city, e.map)} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" /></svg>Open location
                </a>
                <button className="wf-btn" onClick={() => downloadIcs(site, e)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Add to calendar
                </button>
              </div>
              {e.plan && e.plan.length > 0 && <ul className="wf-sched wf-rv">{e.plan.map(([t, w]) => <li key={t + w}><time>{t}</time>{w}</li>)}</ul>}
            </div>
          </section>
        ))}

        <section ref={reg(n)} data-i={n++} id="dress" style={{ minHeight: "150svh" }}>
          <div className="wf-pin"><div className="wf-card">
            <p className="wf-k wf-rv">What to wear</p>
            <h2 className="wf-ttl wf-rv">Dress code</h2>
            {events.map(e => (
              <div key={e.id} className="wf-drow wf-rv">
                <span className="wf-dot" style={{ background: e.colours?.length ? `linear-gradient(135deg,${e.colours[0]},${e.colours[e.colours.length - 1]})` : "linear-gradient(135deg,#E9CC8A,#B48A44)" }} />
                <div><b>{e.name}</b><span>{e.dress}</span>
                  {e.colours && <span className="wf-sw">{e.colours.map(c => <i key={c} style={{ background: c }} />)}</span>}</div>
              </div>
            ))}
          </div></div>
        </section>

        <section ref={reg(n)} data-i={n++} id="rsvp" className="wf-rsvp">
          <div className="wf-pin" style={{ paddingBottom: 110 }}><div className="wf-card">
            {site.rsvpBy && <p className="wf-k wf-rv">Kindly respond by {new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>}
            <h2 className="wf-ttl wf-rv">RSVP</h2>
            {family ? (
              <div className="wf-rv wf-form"><Rsvp site={site} family={family} events={events} initial={replies} /></div>
            ) : (
              <div className="wf-rv wf-samples">
                <p>Every family gets its own link, with their name, their events and their seats. Open one to reply as that family:</p>
                <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><small>{f.events.length} {f.events.length === 1 ? "event" : "events"}, {f.seats} seats</small></Link></li>)}</ul>
              </div>
            )}
          </div></div>
        </section>

        <section ref={reg(n)} data-i={n++} id="closing" className="wf-close" style={{ minHeight: "170svh" }}>
          <div className="wf-pin" style={{ height: "100svh" }}>
            <p className="wf-q wf-rv">{site.closing || "We cannot wait to see you there."}</p>
            <p className="wf-cn wf-rv">{site.bride} <i>&amp;</i> {site.groom}</p>
            <p className="wf-cdate wf-rv">{events.map(e => at(e).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric" })).join(" · ")} {at(events[events.length - 1]).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", month: "long", year: "numeric" })} · {site.city.split(",")[0]}</p>
            {site.sample && <div className="wf-credit"><Link href={`/order/dawatnama/${site.slug}`}>✦ Order a Dawatnama like this</Link></div>}
          </div>
        </section>
      </main>

      {opened && (
        <div className="wf-ui">
          <nav className="wf-dots" aria-label="Sections">
            {parts.map((p, i) => <a key={p.id} href={`#${p.id}`} className={i === active ? "on" : ""} aria-label={p.label}><span>{p.label}</span></a>)}
          </nav>
          <button className={`wf-music ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
            <svg viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
            <span>{music.on ? "Pause music" : "Play music"}</span>
          </button>
          <div className="wf-hint" style={{ opacity: active === 0 ? 1 : 0 }}>
            <span className="c"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F1DBA4" strokeWidth="2" aria-hidden><path d="M6 9l6 6 6-6" /></svg></span>
            <small>Scroll down</small>
          </div>
        </div>
      )}
    </div>
  );
}
