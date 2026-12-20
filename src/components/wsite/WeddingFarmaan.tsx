"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { SiteEvent, SiteFamily, SiteReply, WeddingSite as Site } from "@/lib/sites/types";
import { at, Countdown, dayLine, downloadIcs, Rsvp, timeLine, useMusic } from "./WeddingSite";
import "@fontsource/amiri/arabic-400.css";
import "./farmaan.css";

const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const ORD = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"];
const firstName = (s: string) => s.split(" ")[0];

/** A wax seal pressed with the couple's initials. */
function Seal({ site, size, className = "" }: { site: Site; size: number; className?: string }) {
  return (
    <span className={`wf-seal ${className}`} style={size ? { width: size, height: size } : undefined} aria-hidden>
      <img loading="lazy" decoding="async" src={site.scroll!.seal} alt="" />
      <span className="wf-seal-mark">{site.groom[0]}<i>&amp;</i>{site.bride[0]}</span>
    </span>
  );
}

/** The sealed scroll: pull the tassel, the seal breaks, the scroll rises and unrolls. */
function Opening({ site, onPull, onDone }: { site: Site; onPull: () => void; onDone: () => void }) {
  const S = site.scroll!;
  const [stage, setStage] = useState<"closed" | "open" | "rise">("closed");
  const [pulling, setPulling] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef<number | null>(null);
  // The bow unties into a single tassel; only that tassel follows the finger, then it drops away and the seal breaks.
  const open = () => {
    if (stage !== "closed") return;
    onPull(); setPulling(true); setStage("open");
    setTimeout(() => setStage("rise"), 1150);
    setTimeout(onDone, 1800);
  };
  return (
    <div className={`wf-open ${stage}`}>
      <div className="wf-open-box">
        <div className="wf-rolled">
          <img loading="lazy" decoding="async" src={S.rolled} alt="" className="wf-rolled-img" />
          <div className="wf-knot">
            <img loading="lazy" decoding="async" src={S.sealBroken} alt="" className="wf-knot-broken" />
            <Seal site={site} size={0} className="wf-knot-seal" />
          </div>
          {S.tasselSingle && (
            <div className={`wf-pull ${pulling ? "on" : ""}`} style={{ ["--drag" as string]: `${drag}px` }} aria-hidden>
              <span className="wf-cord" />
              <img loading="lazy" decoding="async" src={S.tasselSingle} alt="" draggable={false} className="wf-single" />
            </div>
          )}
          <button className={`wf-tassel ${pulling ? "pulling" : ""}`} aria-label="Pull the tassel to open the farmaan"
            onPointerDown={e => { if (stage !== "closed") return; e.currentTarget.setPointerCapture(e.pointerId); start.current = e.clientY; setPulling(true); }}
            onPointerMove={e => { if (start.current !== null) setDrag(Math.max(0, Math.min(120, e.clientY - start.current))); }}
            onPointerUp={() => { const d = drag; start.current = null; if (d > 40 || d < 6) open(); else { setDrag(0); setPulling(false); } }}
            onPointerCancel={() => { start.current = null; setDrag(0); setPulling(false); }}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } }}>
            <img loading="lazy" decoding="async" src={S.tassel} alt="" draggable={false} className="wf-bow" />
          </button>
        </div>
        <p className="wf-open-hint">Pull the tassel to open</p>
      </div>
    </div>
  );
}

function Decree({ site, e, n }: { site: Site; e: SiteEvent; n: number }) {
  return (
    <article className="wf-decree" id={`wf-${e.id}`}>
      <p className="wf-ord">The {ORD[n] ?? `${n + 1}th`} gathering</p>
      <figure className="wf-frame"><img src={e.images[0]} alt="" loading="lazy" decoding="async" /></figure>
      {e.urdu && <p className="wf-ev-urdu" lang="ur">{e.urdu}</p>}
      <h3 className="wf-ev-name">{e.name}</h3>
      <p className="wf-ev-date">{dayLine(e)}</p>
      <p className="wf-ev-line">{e.line}</p>
      <dl className="wf-facts">
        <div><dt>Time</dt><dd>{timeLine(e)}</dd></div>
        <div><dt>Venue</dt><dd>{e.venue}, {e.city}</dd></div>
        <div><dt>Dress code</dt><dd>{e.dress}</dd></div>
      </dl>
      <div className="wf-actions">
        <button className="wf-btn" onClick={() => downloadIcs(site, e)}>Add to calendar</button>
        {e.map ? <a className="wf-btn" href={e.map} target="_blank" rel="noopener noreferrer">Directions</a> : <p className="wf-small">Directions will be added once the venue is confirmed.</p>}
      </div>
    </article>
  );
}

export default function WeddingFarmaan({ site, family, replies }: { site: Site; family?: SiteFamily; replies: SiteReply[] }) {
  const S = site.scroll!;
  const events = family ? site.events.filter(e => family.events.includes(e.id)) : site.events;
  const big = events.find(e => e.id === site.bigDay) ?? events[0];
  const [sealed, setSealed] = useState(true);
  const [unroll, setUnroll] = useState(false);
  const [stamp, setStamp] = useState<"idle" | "press" | "open">(replies.length ? "open" : "idle");
  const music = useMusic(site.music);

  useEffect(() => { try { if (sessionStorage.getItem(`wf-in-${site.slug}`)) setSealed(false); } catch { /* private mode */ } }, [site]);
  useEffect(() => { document.documentElement.style.overflow = sealed || unroll ? "hidden" : ""; return () => { document.documentElement.style.overflow = ""; }; }, [sealed, unroll]);
  const opened = () => {
    setSealed(false); setUnroll(true); scrollTo(0, 0);
    setTimeout(() => setUnroll(false), 1700);
    try { sessionStorage.setItem(`wf-in-${site.slug}`, "1"); } catch { /* ignore */ }
  };
  const press = () => { if (stamp !== "idle") return; setStamp("press"); setTimeout(() => setStamp("open"), 900); };
  const fams = `${site.groomFamily.replace(" Family", "")} and ${site.brideFamily.replace(" Family", "")}`;
  const samples = site.sample ? [site.families[0], site.families[3], site.families[5]] : [];
  const by = site.rsvpBy && new Date(`${site.rsvpBy}T12:00:00+05:00`).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="wf" style={{ ["--paper-img" as string]: `url(${S.paper})`, ["--border-img" as string]: `url(${S.border})` }}>
      {sealed && <Opening site={site} onPull={() => music.play()} onDone={opened} />}
      {unroll && (
        <div className="wf-unroll" aria-hidden>
          <div className="wf-unroll-in"><img loading="lazy" decoding="async" src={S.roller} alt="" className="wf-roller-img" /></div>
        </div>
      )}

      <div className="wf-book">
        <div className="wf-roller top" aria-hidden><img loading="lazy" decoding="async" src={S.roller} alt="" /></div>
        <main className="wf-paper">
          <header className="wf-head">
            <div className="wf-headpiece">
              <img loading="lazy" decoding="async" src={S.headpiece} alt="" />
              {site.bismillah && <p className="wf-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
            </div>
            <p className="wf-title-ur" lang="ur">فرمانِ شادی</p>
            <p className="wf-title-en">A royal farmaan of marriage</p>
          </header>

          <section className="wf-sec">
            <p className="wf-body">{site.intro}</p>
            {site.groomParents && <><p className="wf-parents">{site.groomParents}</p><p className="wf-of">and</p></>}
            {site.brideParents && <p className="wf-parents">{site.brideParents}</p>}
            <p className="wf-body">joyfully announce the marriage of their children</p>
            <h1 className="wf-names"><span>{site.groom}</span><span className="wf-amp">&amp;</span><span>{site.bride}</span></h1>
            <p className="wf-urdu" lang="ur">{site.urdu}</p>
            <p className="wf-full">{site.groomFull} and {site.brideFull}</p>
          </section>

          <section className="wf-sec wf-issued">
            <Seal site={site} size={92} />
            {family ? (
              <>
                <p className="wf-body">This farmaan is issued to</p>
                <p className="wf-family">the {family.name}</p>
                <p className="wf-body">with {NUM[family.seats] ?? family.seats} {family.seats === 1 ? "seat" : "seats"} reserved in their honour.</p>
              </>
            ) : <p className="wf-body">Each invited family receives its own farmaan, with their gatherings and seats written on it.</p>}
          </section>

          <section className="wf-sec wf-day">
            <p className="wf-ord">The {big.name}</p>
            <p className="wf-big-date">{dayLine(big)}</p>
            <p className="wf-ev-line">{timeLine(big)} at {big.venue}</p>
            <Countdown to={at(big)} label={`Until the ${big.name}`} />
          </section>

          <section className="wf-sec wf-gatherings">
            <h2 className="wf-h2">The royal gatherings</h2>
            <p className="wf-urdu-h" lang="ur">تقریبات</p>
            <p className="wf-body">{family ? `The ${family.name} is invited to ${NUM[events.length] ?? events.length} ${events.length === 1 ? "gathering" : "gatherings"}.` : `${site.groom} and ${site.bride} celebrate over ${NUM[events.length]} gatherings.`}</p>
          </section>
          {events.map((e, i) => <Decree key={e.id} site={site} e={e} n={i} />)}

          <section className="wf-sec wf-reply" id="reply">
            <h2 className="wf-h2">Your reply</h2>
            {by && <p className="wf-by">Kindly reply by {by}</p>}
            {family ? (
              stamp !== "open" ? (
                <div className={`wf-stamp-wrap ${stamp}`}>
                  <button className="wf-stamp" onClick={press} aria-label="Press the seal to reply"><img loading="lazy" decoding="async" src={S.stamp} alt="" /></button>
                  <Seal site={site} size={86} className="wf-stamped" />
                  <p className="wf-small">Press the seal to reply</p>
                </div>
              ) : (
                <div className="wf-form">
                  <Seal site={site} size={64} />
                  <p className="ws-body">Please let us know for each gathering, for up to {family.seats} {family.seats === 1 ? "guest" : "guests"}.</p>
                  <Rsvp site={site} family={family} events={events} initial={replies} />
                </div>
              )
            ) : (
              <div className="wf-form">
                <p className="ws-body">Each invited family replies from their own farmaan, which shows the gatherings they are invited to and the seats reserved for them.</p>
                {samples.length > 0 && (
                  <div className="ws-samples">
                    <p className="ws-note">This is a sample. Open it as one of the invited families:</p>
                    <ul>{samples.map(f => <li key={f.slug}><Link href={`/w/${site.slug}/${f.slug}`}><span>{f.name}</span><span className="ws-of">{f.events.length} gatherings · {f.seats} seats</span></Link></li>)}</ul>
                  </div>
                )}
              </div>
            )}
          </section>

          <footer className="wf-sec wf-foot">
            <p className="wf-body">Issued with love by the {fams} families</p>
            <p className="wf-sign">{firstName(site.groomFull)} &amp; {firstName(site.brideFull)}</p>
            <p className="wf-body"><em>Your duas are the gift we will treasure most.</em></p>
            {site.sample && <p className="wf-small">Sample website. All names, families, dates and venues are fictional.</p>}
            <Link href="/designs?f=website" className="wf-made">A Noor-e-Rasm wedding website</Link>
          </footer>
        </main>
        <div className="wf-roller bottom" aria-hidden><img loading="lazy" decoding="async" src={S.roller} alt="" /></div>
      </div>

      <button className={`wf-sound ${music.on ? "on" : ""}`} onClick={music.toggle} aria-pressed={music.on}>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>{music.on ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" fill="currentColor" /> : <path d="M8 5v14l11-7z" fill="currentColor" />}</svg>
        <span>{music.on ? "Pause music" : "Play music"}</span>
      </button>
    </div>
  );
}
