"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { hostsLine, siteTitle } from "@/lib/sites/names";
import "./wsite.css";

const TZ = "Asia/Karachi";
export const at = (e: SiteEvent) => new Date(`${e.date}T${e.time}:00+05:00`);
export const dayLine = (e: SiteEvent) => at(e).toLocaleDateString("en-GB", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const timeLine = (e: SiteEvent) => at(e).toLocaleTimeString("en-GB", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true }).replace(" ", " ");
export const short = (e: SiteEvent) => at(e).toLocaleDateString("en-GB", { timeZone: TZ, day: "numeric", month: "long" });

export function rangeLine(events: SiteEvent[]) {
  const a = at(events[0]), b = at(events[events.length - 1]);
  const o = (d: Date, opt: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", { timeZone: TZ, ...opt });
  if (events.length === 1) return o(a, { day: "numeric", month: "long", year: "numeric" });
  return `${o(a, { day: "numeric" })} – ${o(b, { day: "numeric", month: "long", year: "numeric" })}`;
}

export function downloadIcs(site: Site, e: SiteEvent) {
  const s = at(e), f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = e.end ? new Date(`${e.date}T${e.end}:00+05:00`) : new Date(s.getTime() + 4 * 3600_000);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Noor-e-Rasm//Wedding//EN", "BEGIN:VEVENT",
    `UID:${site.slug}-${e.id}@noorerasm.com`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(end)}`,
    `SUMMARY:${site.kid ? siteTitle(site) : `${e.name}: ${siteTitle(site)}`}`, `LOCATION:${e.venue}\\, ${e.city}`, `DESCRIPTION:${site.kid ? "Dress-up" : "Dress code"}: ${e.dress}`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = `${site.slug}-${e.name.toLowerCase().replace(/[^a-z]+/g, "-")}.ics`;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** Music that follows the section on screen, with a soft crossfade between songs. */
/** Tracks the guest has paused on this page load, so a language switch does not restart them. */
const pausedTracks = new Set<string>();

export function useMusic(track: string) {
  const [on, setOn] = useState(false);
  const cur = useRef<HTMLAudioElement | null>(null);
  const wanted = useRef(track);
  const paused = useRef(pausedTracks.has(track));
  const alive = useRef(true);
  const fade = (a: HTMLAudioElement, to: number, done?: () => void) => {
    const from = a.volume, t0 = performance.now();
    const step = (t: number) => { const k = Math.min(1, (t - t0) / 1200); a.volume = Math.min(1, Math.max(0, from + (to - from) * k)); if (k < 1) requestAnimationFrame(step); else done?.(); };
    requestAnimationFrame(step);
  };
  /** One song element per page; every play request reuses it, so the song can never play twice. */
  const element = () => {
    if (!cur.current) { const a = new Audio(wanted.current); a.loop = true; a.volume = 0; a.preload = "auto"; cur.current = a; }
    return cur.current;
  };
  const play = () => {
    if (paused.current || !alive.current || !wanted.current) return;
    const a = element();
    if (!a.paused) { setOn(true); return; }
    a.play().then(() => { if (!alive.current || paused.current) { a.pause(); return; } setOn(true); fade(a, .8); }).catch(() => setOn(false));
  };
  const pause = () => { paused.current = true; pausedTracks.add(wanted.current); const a = cur.current; if (a) fade(a, 0, () => a.pause()); setOn(false); };
  const toggle = () => { if (on) pause(); else { paused.current = false; pausedTracks.delete(wanted.current); play(); } };
  // Track changes while playing crossfade to the new song.
  useEffect(() => {
    if (wanted.current === track) return;
    wanted.current = track;
    const old = cur.current; cur.current = null;
    if (old) fade(old, 0, () => old.pause());
    if (on) play();
  }, [track]); // eslint-disable-line react-hooks/exhaustive-deps
  // Music is on by default: try to start at once; if the browser waits for a gesture,
  // start on the guest's first tap, click or key press. Pausing stops this for the visit.
  useEffect(() => {
    alive.current = true;
    const evs = ["pointerdown", "keydown", "touchstart"];
    const go = () => { off(); play(); };
    const off = () => evs.forEach(e => window.removeEventListener(e, go));
    evs.forEach(e => window.addEventListener(e, go, { once: true, passive: true }));
    play();
    return () => {
      // leaving the page (or the phone frame taking over) stops the song for good
      alive.current = false; off();
      const a = cur.current; cur.current = null;
      if (a) { a.pause(); a.removeAttribute("src"); a.load(); }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return { on, toggle, play };
}

export function Countdown({ to, label }: { to: Date; label: string }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => { const t = () => setN(Math.max(0, to.getTime() - Date.now())); t(); const i = setInterval(t, 1000); return () => clearInterval(i); }, [to]);
  const parts: [number, string][] = n === null ? [] : [[Math.floor(n / 864e5), "days"], [Math.floor(n / 36e5) % 24, "hours"], [Math.floor(n / 6e4) % 60, "minutes"], [Math.floor(n / 1e3) % 60, "seconds"]];
  return (
    <div className="ws-count" aria-live="off">
      <p className="ws-kicker">{label}</p>
      <div className="ws-count-row">
        {(n === null ? [[0, "days"], [0, "hours"], [0, "minutes"], [0, "seconds"]] as [number, string][] : parts).map(([v, l]) => (
          <div key={l} className="ws-count-cell"><span className="ws-count-n">{n === null ? "–" : String(v).padStart(2, "0")}</span><span className="ws-count-l">{l}</span></div>
        ))}
      </div>
    </div>
  );
}

export function Rsvp({ site, family, events, initial }: { site: Site; family: SiteFamily; events: SiteEvent[]; initial: SiteReply[] }) {
  const init = useMemo(() => Object.fromEntries(events.map(e => {
    const r = initial.find(x => x.event === e.id);
    return [e.id, { status: r?.status, count: r?.count || family.seats }];
  })) as Record<string, { status?: "yes" | "no"; count: number }>, [events, initial, family.seats]);
  const [ans, setAns] = useState(init);
  const [msg, setMsg] = useState(initial.find(r => r.message)?.message ?? "");
  const [state, setState] = useState<"edit" | "busy" | "done">(initial.length ? "done" : "edit");
  const [err, setErr] = useState("");
  const set = (id: string, v: Partial<{ status: "yes" | "no"; count: number }>) => setAns(a => ({ ...a, [id]: { ...a[id], ...v } }));

  async function send() {
    const replies = events.filter(e => ans[e.id].status).map(e => ({ event: e.id, status: ans[e.id].status!, count: ans[e.id].count, message: msg }));
    if (replies.length < events.length) { setErr("Please choose a reply for every event."); return; }
    setErr(""); setState("busy");
    const r = await fetch("/api/site-rsvp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ site: site.slug, family: family.slug, replies }) })
      .then(r => r.json()).catch(() => ({ error: "Your reply could not be sent. Check your connection and try again." }));
    if (r.error) { setErr(r.error); setState("edit"); return; }
    setState("done");
  }

  if (state === "done") return (
    <div className="ws-rsvp-done">
      <p className="ws-script ws-thanks">Thank you</p>
      <p className="ws-body">Your reply has been sent to {hostsLine(site)}.</p>
      <ul className="ws-rsvp-sum">
        {events.map(e => <li key={e.id}><span>{e.name}</span><span>{ans[e.id].status === "yes" ? `Attending, ${ans[e.id].count} ${ans[e.id].count === 1 ? "guest" : "guests"}` : "Not attending"}</span></li>)}
      </ul>
      <button className="ws-btn ws-btn-line" onClick={() => setState("edit")}>Change our reply</button>
    </div>
  );

  return (
    <form className="ws-rsvp" onSubmit={e => { e.preventDefault(); send(); }}>
      {events.map(e => {
        const a = ans[e.id];
        return (
          <fieldset key={e.id} className="ws-rsvp-row">
            <legend><span className="ws-rsvp-ev">{e.name}</span><span className="ws-rsvp-date">{short(e)}</span></legend>
            <div className="ws-choice" role="radiogroup" aria-label={`Reply for ${e.name}`}>
              <label className={a.status === "yes" ? "on" : ""}><input type="radio" name={e.id} checked={a.status === "yes"} onChange={() => set(e.id, { status: "yes" })} />{site.kid ? "Yes, we'll be there" : "Joyfully accept"}</label>
              <label className={a.status === "no" ? "on" : ""}><input type="radio" name={e.id} checked={a.status === "no"} onChange={() => set(e.id, { status: "no" })} />{site.kid ? "Sorry, we can't come" : "Regretfully decline"}</label>
            </div>
            {a.status === "yes" && (
              <div className="ws-seats">
                <span>Guests attending</span>
                <div className="ws-stepper">
                  <button type="button" aria-label={`Fewer guests for ${e.name}`} disabled={a.count <= 1} onClick={() => set(e.id, { count: a.count - 1 })}>−</button>
                  <output aria-live="polite">{a.count}</output>
                  <button type="button" aria-label={`More guests for ${e.name}`} disabled={a.count >= family.seats} onClick={() => set(e.id, { count: a.count + 1 })}>+</button>
                </div>
                <span className="ws-of">of {family.seats}</span>
              </div>
            )}
          </fieldset>
        );
      })}
      <label className="ws-msg">
        <span>{site.kid?.aqiqah ? `A dua for baby ${site.kid.name}` : site.kid ? `A birthday message for ${site.kid.name}` : "A message or dua for the couple"} <em>(optional)</em></span>
        <textarea value={msg} maxLength={500} rows={3} onChange={e => setMsg(e.target.value)} />
      </label>
      {err && <p className="ws-err" role="alert">{err}</p>}
      <button className="ws-btn ws-btn-gold" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send our reply"}</button>
    </form>
  );
}

export default function WeddingSite({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const scenes = useMemo(() => [{ key: "open", images: [site.hero], music: site.music }, ...events.map(e => ({ key: e.id, images: e.images, music: e.music })), { key: "rsvp", images: [site.hero], music: site.music }], [site, events]);
  const [active, setActive] = useState(0);
  const [alt, setAlt] = useState(0);
  const music = useMusic(scenes[active].music);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) setActive(Number((x.target as HTMLElement).dataset.scene)); }), { rootMargin: "-50% 0px -50% 0px" });
    refs.current.forEach(r => r && io.observe(r));
    return () => io.disconnect();
  }, [scenes.length]);
  // Scenes with two pictures (Nikah & Baraat) move from one to the other.
  useEffect(() => { setAlt(0); if (scenes[active].images.length < 2) return; const i = setInterval(() => setAlt(a => a + 1), 7000); return () => clearInterval(i); }, [active, scenes]);
  // The first tap anywhere starts the music, as guests expect from an invitation.
  useEffect(() => {
    const go = (e: Event) => { if ((e.target as HTMLElement).closest?.(".ws-music")) return; music.play(); off(); };
    const off = () => { window.removeEventListener("pointerdown", go); window.removeEventListener("keydown", go); };
    window.addEventListener("pointerdown", go, { once: true }); window.addEventListener("keydown", go, { once: true });
    return off;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const imgs = useMemo(() => Array.from(new Set(scenes.flatMap(s => s.images))), [scenes]);
  const shown = scenes[active].images[alt % scenes[active].images.length];
  const first = events[0];
  const reg = (i: number) => (el: HTMLElement | null) => { refs.current[i] = el; };
  const samples = site.sample ? ["g001-rehman", "g002-malik", "g008-sheikh"].map(s => site.families.find(f => f.slug === s)!).filter(Boolean) : [];

  return (
    <div className="ws">
      {/* Background scenes: sharp on phones, softened behind the arched window on wide screens */}
      <div className="ws-bg" aria-hidden>
        {imgs.map(src => <img loading="lazy" decoding="async" key={src} src={src} alt="" className={src === shown ? "on" : ""} />)}
        <div className="ws-bg-tint" />
      </div>
      <div className="ws-window" aria-hidden>
        <div className="ws-window-in">{imgs.map(src => <img loading="lazy" decoding="async" key={src} src={src} alt="" className={src === shown ? "on" : ""} />)}</div>
        <svg className="ws-window-line" viewBox="0 0 90 160" preserveAspectRatio="none"><path d="M1 159 V56 C1 27 28 14 45 1.5 C62 14 89 27 89 56 V159 Z" fill="none" stroke="currentColor" strokeWidth=".5" vectorEffect="non-scaling-stroke" /></svg>
      </div>

      <main className="ws-main">
        <section ref={reg(0)} data-scene={0} className="ws-sec ws-open">
          <div className="ws-open-in">
            {site.bismillah && <p className="ws-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
            <p className="ws-kicker">Together with their families</p>
            <h1 className="ws-names"><span className="ws-script">{site.groom}</span><span className="ws-amp">&amp;</span><span className="ws-script">{site.bride}</span></h1>
            <p className="ws-urdu" lang="ur">{site.urdu}</p>
            <p className="ws-dates">{rangeLine(events)}<span aria-hidden> · </span><br className="ws-br" />{site.city.split(",")[0]}</p>
            {family ? (
              <div className="ws-personal">
                <p className="ws-dear">Dear {family.name},</p>
                <p className="ws-body">We would be honoured by your presence. {family.seats} {family.seats === 1 ? "seat is" : "seats are"} reserved for you.</p>
              </div>
            ) : <p className="ws-body ws-invite">request the pleasure of your company at their wedding celebrations</p>}
            <a href="#ws-ev-0" className="ws-cue">Your invitation<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></a>
          </div>
        </section>

        <section className="ws-sec ws-intro" data-scene={0}>
          <div className="ws-card">
            <Countdown to={at(first)} label={`Until the ${first.name}`} />
            <p className="ws-blessing">With the blessings of</p>
            <p className="ws-fams"><span>The {site.groomFamily}</span><span className="ws-and">and</span><span>The {site.brideFamily}</span></p>
          </div>
        </section>

        {events.map((e, i) => (
          <section key={e.id} id={`ws-ev-${i}`} ref={reg(i + 1)} data-scene={i + 1} className="ws-sec ws-event">
            <div className="ws-card">
              <p className="ws-kicker">{dayLine(e)}</p>
              <h2 className="ws-script ws-ev-name">{e.name}</h2>
              <p className="ws-body ws-ev-line">{e.line}</p>
              <dl className="ws-facts">
                <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
                <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
                <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
              </dl>
              <div className="ws-actions">
                <button className="ws-btn ws-btn-line" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
                {e.map ? <a className="ws-btn ws-btn-line" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a>
                  : <p className="ws-note">Directions will be added once the venue is confirmed.</p>}
              </div>
            </div>
          </section>
        ))}

        <section ref={reg(events.length + 1)} data-scene={events.length + 1} className="ws-sec ws-reply" id="reply">
          <div className="ws-card">
            <p className="ws-kicker">Kindly reply</p>
            <h2 className="ws-h2">Will you join us?</h2>
            {family ? (
              <>
                <p className="ws-body">Please let us know for each event, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                <Rsvp site={site} family={family} events={events} initial={replies} />
              </>
            ) : (
              <>
                <p className="ws-body">Each invited family replies from their own private link, which shows the events they are invited to and the seats reserved for them.</p>
                {samples.length > 0 && (
                  <div className="ws-samples">
                    <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                    <ul>
                      {samples.map(f => (
                        <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.map(id => site.events.find(e => e.id === id)!.name).join(", ")} · {f.seats} seats</span></Link></li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <footer className="ws-foot">
          <p className="ws-script ws-foot-names">{site.groom} &amp; {site.bride}</p>
          <p>Hosted by the {site.groomFamily.replace(" Family", "")} and {site.brideFamily.replace(" Family", "")} families</p>
          {site.sample && <p className="ws-note">Sample Dawatnama. All names, families and venues are fictional.</p>}
          <Link href="/designs?f=sample" className="ws-made">A Noor-e-Rasm wedding Dawatnama</Link>
        </footer>
      </main>

      <button className={`ws-music ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>{music.on
          ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" />
          : <path d="M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zm10-2a3 3 0 1 1-3-3 3 3 0 0 1 3 3z" fill="none" stroke="currentColor" strokeWidth="1.6" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
