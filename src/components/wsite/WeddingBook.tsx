"use client";
/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, rangeLine, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/amiri/arabic-400.css";
import "./book.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];

/** A soft wooden knock, made in the browser so no sound file is needed. */
function knockSound(ctx: AudioContext | null) {
  if (!ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(70, t + .12);
  g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .2);
  const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * .05, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = .8;
  const ng = ctx.createGain(); ng.gain.value = .35;
  n.buffer = b; n.connect(f).connect(ng).connect(ctx.destination); n.start(t);
}

function Door({ src, onOpen, onKnock }: { src: string; onOpen: () => void; onKnock: () => void }) {
  const [n, setN] = useState(0);
  const [open, setOpen] = useState(false);
  const [rip, setRip] = useState<{ x: number; y: number; k: number }[]>([]);
  const ctx = useRef<AudioContext | null>(null);
  const knock = (x: number, y: number) => {
    if (open) return;
    try { ctx.current ??= new AudioContext(); } catch { /* no audio */ }
    knockSound(ctx.current); onKnock();
    setRip(r => [...r.slice(-2), { x, y, k: Date.now() }]);
    const m = n + 1; setN(m);
    if (m >= 3) { setOpen(true); setTimeout(onOpen, 2000); }
  };
  return (
    <div className={`wb-door ${open ? "open" : ""}`} aria-hidden={open}>
      <button className="wb-door-btn" aria-label={`Knock on the door. ${3 - n} ${3 - n === 1 ? "knock" : "knocks"} to open`}
        onPointerDown={e => { const r = e.currentTarget.getBoundingClientRect(); knock(e.clientX - r.left, e.clientY - r.top); }}
        onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const r = e.currentTarget.getBoundingClientRect(); knock(r.width / 2, r.height * .52); } }}>
        <span className="wb-leaf l"><img loading="lazy" decoding="async" src={src} alt="" /></span>
        <span className="wb-leaf r"><img loading="lazy" decoding="async" src={src} alt="" /></span>
        <span className="wb-seam" />
        {rip.map(p => <span key={p.k} className="wb-ripple" style={{ left: p.x, top: p.y }} />)}
      </button>
      <div className="wb-door-hint">
        <p>Knock three times</p>
        <span className="wb-dots" aria-hidden>{[0, 1, 2].map(i => <i key={i} className={i < n ? "on" : ""} />)}</span>
      </div>
    </div>
  );
}

/** Falling rose petals, drawn once on a canvas over the opening. */
function Petals({ go }: { go: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!go || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, x = c.getContext("2d")!, dpr = Math.min(2, devicePixelRatio || 1);
    const W = c.clientWidth, H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; x.scale(dpr, dpr);
    const cols = ["#B3243A", "#D94F6A", "#E8A0A8", "#8E1B2E", "#E9C36B"];
    const ps = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: -Math.random() * H * .8, s: 5 + Math.random() * 7, v: .7 + Math.random() * 1.3, a: Math.random() * 6, w: (Math.random() - .5) * .04, c: cols[Math.floor(Math.random() * cols.length)] }));
    let raf = 0; const t0 = performance.now();
    const draw = (t: number) => {
      x.clearRect(0, 0, W, H);
      const fade = Math.min(1, Math.max(0, (9000 - (t - t0)) / 2000));
      for (const p of ps) {
        p.y += p.v; p.x += Math.sin((p.y + p.a * 40) / 50) * .6; p.a += p.w;
        x.save(); x.globalAlpha = .9 * fade; x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
        x.beginPath(); x.ellipse(0, 0, p.s, p.s * .6, 0, 0, Math.PI * 2); x.fill(); x.restore();
      }
      if (fade > 0) raf = requestAnimationFrame(draw); else x.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [go]);
  return <canvas ref={ref} className="wb-petals" aria-hidden />;
}

function Hero({ site, events, onMet }: { site: Site; events: SiteEvent[]; onMet: () => void }) {
  const [p, setP] = useState(0);
  const [met, setMet] = useState(false);
  const hold = useRef<{ raf: number; t0: number; from: number } | null>(null);
  const DUR = 1400;
  const stop = useCallback(() => {
    if (!hold.current) return; cancelAnimationFrame(hold.current.raf); hold.current = null;
    if (!met) { const back = (v: number) => { setP(q => { const n = Math.max(0, q - .05); if (n > 0) requestAnimationFrame(() => back(n)); return n; }); }; back(0); }
  }, [met]);
  const start = () => {
    if (met || hold.current) return;
    const from = p, t0 = performance.now();
    const tick = (t: number) => {
      const v = Math.min(1, from + (t - t0) / DUR); setP(v);
      if (v >= 1) { hold.current = null; setMet(true); onMet(); return; }
      hold.current = { raf: requestAnimationFrame(tick), t0, from };
    };
    hold.current = { raf: requestAnimationFrame(tick), t0, from };
  };
  useEffect(() => () => { if (hold.current) cancelAnimationFrame(hold.current.raf); }, []);
  return (
    <section className={`wb-hero ${met ? "met" : ""}`} data-scene={met ? site.together : site.apart}>
      <img loading="lazy" decoding="async" src={site.apart} alt="Bride and groom standing apart in a Mughal garden" className="wb-hero-img apart" style={{ transform: `scale(${1.04 - p * .04})` }} />
      <img loading="lazy" decoding="async" src={site.together} alt="Bride and groom together under the arch" className="wb-hero-img together" />
      <Petals go={met} />
      <div className="wb-hero-foot">
        {!met ? (
          <div className="wb-hold">
            <button className="wb-heart" aria-label="Hold to bring them together"
              onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); start(); }} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop}
              onKeyDown={e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } }} onKeyUp={stop}
              onContextMenu={e => e.preventDefault()}>
              <svg viewBox="0 0 48 44" width="64" height="58" aria-hidden>
                <defs><clipPath id="wb-fill"><rect x="0" y={44 - 44 * p} width="48" height="44" /></clipPath></defs>
                <path d="M24 42S3 29 3 14A10.5 10.5 0 0 1 24 8a10.5 10.5 0 0 1 21 6c0 15-21 28-21 28z" fill="rgba(245,237,224,.35)" stroke="#E9C36B" strokeWidth="1.5" />
                <path d="M24 42S3 29 3 14A10.5 10.5 0 0 1 24 8a10.5 10.5 0 0 1 21 6c0 15-21 28-21 28z" fill="#C9A24E" clipPath="url(#wb-fill)" />
              </svg>
            </button>
            <p>Hold to bring them together</p>
          </div>
        ) : (
          <div className="wb-names">
            <h1><span>{site.groom}</span><span className="wb-amp">&amp;</span><span>{site.bride}</span></h1>
            <p className="wb-lead">are getting married</p>
            <p className="wb-urdu-names" lang="ur">{site.urdu}</p>
            <p className="wb-when">{rangeLine(events)}<span aria-hidden> · </span>{site.city.split(",")[0]}</p>
            <a href="#wb-welcome" className="wb-scroll">Scroll<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" /></svg></a>
          </div>
        )}
      </div>
    </section>
  );
}

/** Three gold coins the guest scratches to find the date. */
function Scratch({ e }: { e: SiteEvent }) {
  const d = at(e);
  const parts = [d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric" }), d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", month: "short" }), d.toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", year: "numeric" })];
  const [done, setDone] = useState([false, false, false]);
  const all = done.every(Boolean);
  return (
    <div className="wb-scratch">
      <div className="wb-coins">
        {parts.map((t, i) => <Coin key={i} text={t} done={done[i]} onDone={() => setDone(v => v.map((x, k) => k === i ? true : x))} />)}
      </div>
      <p className={`wb-reveal ${all ? "on" : ""}`} aria-live="polite">{all ? <>{dayLine(e)}<br />the {e.name}</> : "Scratch all three"}</p>
      {!all && <button className="wb-link" onClick={() => setDone([true, true, true])}>Show the date</button>}
    </div>
  );
}
function Coin({ text, done, onDone }: { text: string; done: boolean; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const down = useRef(false);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d", { willReadFrequently: true })!, S = c.clientWidth, dpr = Math.min(2, devicePixelRatio || 1);
    c.width = S * dpr; c.height = S * dpr; x.scale(dpr, dpr);
    const g = x.createRadialGradient(S * .35, S * .3, S * .05, S / 2, S / 2, S * .55);
    g.addColorStop(0, "#F6E3A6"); g.addColorStop(.45, "#C9A24E"); g.addColorStop(1, "#8A6A2C");
    x.fillStyle = g; x.beginPath(); x.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,248,220,${Math.random() * .35})`; x.fillRect(Math.random() * S, Math.random() * S, 1.2, 1.2); }
    x.strokeStyle = "rgba(255,245,210,.55)"; x.lineWidth = 1; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 5, 0, Math.PI * 2); x.stroke();
  }, []);
  useEffect(() => { if (done) ref.current?.classList.add("gone"); }, [done]);
  const scratch = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    if (done || !(down.current || ev.buttons === 1)) return;
    const c = ref.current!, r = c.getBoundingClientRect(), x = c.getContext("2d")!;
    x.globalCompositeOperation = "destination-out"; x.fillStyle = "#000"; x.beginPath(); x.arc(ev.clientX - r.left, ev.clientY - r.top, 15, 0, Math.PI * 2); x.fill();
    const px = x.getImageData(0, 0, c.width, c.height).data; let clear = 0;
    for (let i = 3; i < px.length; i += 64) if (px[i] < 40) clear++;
    if (clear / (px.length / 64) > .5) onDone();
  };
  return (
    <div className="wb-coin">
      <span className="wb-coin-text">{text}</span>
      <canvas ref={ref} aria-hidden onPointerDown={e => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); scratch(e); }} onPointerMove={scratch} onPointerUp={() => { down.current = false; }} />
    </div>
  );
}

/** The Nikah clip follows the scroll: the couple walks towards each other as the guest reads on. */
function WalkVideo({ src, poster }: { src: string; poster: string }) {
  const v = useRef<HTMLVideoElement>(null), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const vid = v.current!, el = box.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { vid.addEventListener("loadedmetadata", () => { vid.currentTime = vid.duration - .05; }, { once: true }); return; }
    let raf = 0, want = 0;
    const onScroll = () => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const k = Math.min(1, Math.max(0, (vh * .95 - r.top) / (vh * .75)));
      want = k * ((vid.duration || 4) - .05);
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (Math.abs(vid.currentTime - want) > .03) vid.currentTime = want; });
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={box} className="wb-video">
      <video ref={v} src={src} poster={poster} muted playsInline preload="auto" aria-label="The bride and groom walk towards each other and join hands" />
    </div>
  );
}

function EventChapter({ site, e }: { site: Site; e: SiteEvent }) {
  return (
    <article className="wb-event" data-scene={e.images[0]} id={`wb-${e.id}`}>
      {e.video ? <WalkVideo src={e.video.src} poster={e.video.poster} /> : <img src={e.images[0]} alt="" loading="lazy" decoding="async" className="wb-painting" />}
      <div className="wb-event-text">
        {e.urdu && <p className="wb-ev-urdu" lang="ur">{e.urdu}</p>}
        <h3 className="wb-ev-name">{e.name}</h3>
        <p className="wb-ev-date">{dayLine(e)}</p>
        <p className="wb-ev-line">{e.line}</p>
        <dl className="wb-facts">
          <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
          <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
          <div><dt>Dress code</dt><dd>{e.dress}{e.colours && <span className="wb-swatches" aria-hidden>{e.colours.map(c => <i key={c} style={{ background: c }} />)}</span>}</dd></div>
        </dl>
        <div className="wb-actions">
          <button className="wb-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
          {e.map ? <a className="wb-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wb-small">Directions will be added once the venue is confirmed.</p>}
        </div>
      </div>
    </article>
  );
}

export default function WeddingBook({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [entered, setEntered] = useState(false);
  const [door, setDoor] = useState(true);
  const [askReply, setAskReply] = useState(replies.length > 0);
  const [scene, setScene] = useState(site.door!);
  const music = useMusic(site.music);
  const root = useRef<HTMLDivElement>(null);

  // A guest who has already opened the door in this visit goes straight in.
  useEffect(() => { try { if (sessionStorage.getItem(`wb-in-${site.slug}`)) { setDoor(false); setEntered(true); setScene(site.apart!); } } catch { /* private mode */ } }, [site]);
  const opened = () => { setDoor(false); setEntered(true); setScene(site.apart!); try { sessionStorage.setItem(`wb-in-${site.slug}`, "1"); } catch { /* ignore */ } };
  useEffect(() => { document.documentElement.style.overflow = door ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [door]);

  // Wide screens show the current painting softly behind the page.
  useEffect(() => {
    if (!entered) return;
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) setScene((x.target as HTMLElement).dataset.scene!); }), { rootMargin: "-50% 0px -50% 0px" });
    root.current!.querySelectorAll("[data-scene]").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [entered]);

  const backdrops = useMemo(() => Array.from(new Set([site.door!, site.apart!, site.together!, ...events.map(e => e.images[0]), site.feast!])), [site, events]);
  const samples = site.sample ? [site.families[1], site.families[2], site.families[5]] : [];

  return (
    <div className="wb" ref={root}>
      <div className="wb-bg" aria-hidden>{backdrops.map(s => <img key={s} src={s} alt="" className={s === scene ? "on" : ""} loading="lazy" />)}</div>

      {door && <Door src={site.door!} onKnock={() => music.play()} onOpen={opened} />}

      <main className="wb-book">
        <Hero site={site} events={events} onMet={() => setScene(site.together!)} />

        <section className="wb-page wb-verse" id="wb-welcome" data-scene={site.together}>
          {site.bismillah && <p className="wb-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
          <p className="wb-ayah" lang="ar">وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</p>
          <p className="wb-ayah-en">“And of His signs is this: He created for you helpmeets from yourselves that ye might find rest in them, and He ordained between you love and mercy.”</p>
          <p className="wb-small">Surah Ar-Rum 30:21, translated by Marmaduke Pickthall</p>
          <Flourish />
          {family && <p className="wb-dear">Dear {family.name},</p>}
          <p className="wb-body">{site.intro ?? `With the blessings of their families, ${site.groomFull} and ${site.brideFull} invite you to share in their wedding celebrations.`}</p>
          {(site.groomParents || site.brideParents) && (
            <div className="wb-parents">
              {site.groomParents && <div><p className="wb-parent-names">{site.groomParents}</p><p className="wb-parent-of">on the wedding of their son, {site.groom}</p></div>}
              {site.groomParents && site.brideParents && <p className="wb-parent-and" aria-hidden>&amp;</p>}
              {site.brideParents && <div><p className="wb-parent-names">{site.brideParents}</p><p className="wb-parent-of">on the wedding of their daughter, {site.bride}</p></div>}
            </div>
          )}
          {family && <p className="wb-seats">We have kept {NUM[family.seats] ?? family.seats} {family.seats === 1 ? "seat" : "seats"} for you.</p>}
        </section>

        {site.story && site.story.length > 0 && (
          <section className="wb-page wb-story" data-scene={site.together}>
            <h2 className="wb-h2">Our Story</h2>
            <p className="wb-urdu-h" lang="ur">ہماری کہانی</p>
            <ol className="wb-timeline">
              {site.story.map(m => (
                <li key={m.year + m.place}>
                  <p className="wb-tl-year">{m.year}</p>
                  <p className="wb-tl-place">{m.place}</p>
                  <p className="wb-tl-text">{m.text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="wb-band" data-scene={site.together}>
          <p className="wb-band-label">The big day</p>
          <Scratch e={big} />
          <div className="wb-band-rule" />
          <Countdown to={at(big)} label={`Until the ${big.name}`} />
        </section>

        <section className="wb-page wb-chapters">
          <h2 className="wb-h2">The celebrations</h2>
          <p className="wb-urdu-h" lang="ur">تقریبات</p>
          <p className="wb-body">{events.length === 1 ? "One evening" : `${NUM[events.length][0].toUpperCase()}${NUM[events.length].slice(1)} gatherings`}, and a place for you at each.</p>
        </section>
        {events.map(e => <EventChapter key={e.id} site={site} e={e} />)}

        <section className="wb-band wb-reply" id="reply" data-scene={site.feast}>
          <img src={site.feast} alt="A festive thali laid out in a palace courtyard" loading="lazy" className="wb-feast" />
          <h2 className="wb-h2">A place at our table</h2>
          {site.rsvpBy && <p className="wb-by">Kindly reply by {new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" })}</p>}
          {family ? (
            !askReply ? (
              <div className="wb-knock">
                <button className="wb-knocker" onClick={() => setAskReply(true)} aria-label="Knock to reply">
                  <img loading="lazy" decoding="async" src={site.knocker} alt="" />
                </button>
                <p>Knock to reply</p>
              </div>
            ) : (
              <div className="wb-form">
                <p className="ws-body">Please let us know for each gathering, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </div>
            )
          ) : (
            <div className="wb-form">
              <p className="ws-body">Each invited family replies from their own private link, which shows the gatherings they are invited to and the seats kept for them.</p>
              {samples.length > 0 && (
                <div className="ws-samples">
                  <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                  <ul>
                    {samples.map(f => (
                      <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} gatherings · {f.seats} seats</span></Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        <footer className="wb-page wb-foot" data-scene={site.together}>
          <Flourish />
          <p className="wb-foot-names">{site.groom} &amp; {site.bride}</p>
          <p className="wb-body">Your duas are the gift we will treasure most.</p>
          <p className="wb-small">Hosted by the {site.groomFamily.replace(" Family", "")} and {site.brideFamily.replace(" Family", "")} families</p>
          {site.sample && <p className="wb-small">Sample website. All names, families and venues are fictional.</p>}
          <Link href="/designs?f=website" className="wb-made">A Noor-e-Rasm wedding website</Link>
        </footer>
      </main>

      <button className={`wb-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on
          ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
          : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}

function Flourish() {
  return (
    <svg className="wb-flourish" viewBox="0 0 200 24" aria-hidden>
      <path d="M10 12h64M126 12h64" stroke="currentColor" strokeWidth=".8" />
      <path d="M100 3c4 5 4 13 0 18-4-5-4-13 0-18z M86 12c5-4 10-4 14 0-4 4-9 4-14 0z M114 12c-5-4-10-4-14 0 4 4 9 4 14 0z" fill="currentColor" />
      <circle cx="80" cy="12" r="1.6" fill="currentColor" /><circle cx="120" cy="12" r="1.6" fill="currentColor" />
    </svg>
  );
}
