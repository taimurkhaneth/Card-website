"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { ArtSpec, Content, EventItem, Fonts, GuestView, Layout, Palette } from "@/lib/types";
import { calendarLink, dateParts, fmtDate, fmtDay, fmtTime, mapLink, parseDate, telLink, waLink } from "@/lib/format";
import { Openings } from "./Openings";
import { Covers } from "./Covers";
import { SceneStory } from "./SceneStory";
import { ArtCard } from "./Art";
import { sceneFromArt } from "@/lib/art-story";
import { Flourish, LeafSprig, Marigold, StarDivider, Star8 } from "./Ornaments";
import { namesOf } from "./names";
import "./fonts";
import "./invitation.css";
import "./art.css";

export { namesOf };

export type InviteTemplate = { layout: Layout; palette: Palette; fonts: Fonts; art?: ArtSpec | null; music?: string };
export type InviteMode = "live" | "demo" | "editor" | "cover";

type Props = {
  template: InviteTemplate;
  content: Content;
  events: EventItem[];
  guest?: GuestView | null;
  mode: InviteMode;
  slug?: string;
  notice?: string;
  brand?: string;
  wishes?: { name: string; message: string }[];
};

export function inviteVars(t: InviteTemplate): CSSProperties {
  const p = t.palette, f = t.fonts;
  return {
    ["--bg" as string]: p.bg, ["--surface" as string]: p.surface, ["--ink" as string]: p.ink, ["--muted" as string]: p.muted,
    ["--accent" as string]: p.accent, ["--accent2" as string]: p.accent2, ["--gold" as string]: p.gold,
    ["--f-display" as string]: f.display, ["--f-script" as string]: f.script, ["--f-body" as string]: f.body,
  };
}

export default function Invitation(props: Props) {
  const { template, content, events, guest, mode, slug, notice, brand, wishes } = props;
  const layout = template.layout;
  const visibleEvents = useMemo(() => {
    const list = guest && guest.eventIds.length ? events.filter(e => guest.eventIds.includes(e.id)) : events;
    return list;
  }, [events, guest]);
  const first = visibleEvents.find(e => e.date) ?? null;
  const vars = inviteVars(template);
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [opened, setOpened] = useState(mode === "editor" || mode === "cover" || layout === "art"); // illustrated cards show straight away, no opening
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (mode === "editor" || mode === "cover") return;
    const els = rootRef.current?.querySelectorAll(".rv");
    if (!els?.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.18 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [mode, opened]);

  const startMusic = () => {
    if (!content.musicUrl || !audioRef.current) return;
    audioRef.current.volume = 0.6;
    audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
  };

  if (mode === "cover") {
    return (
      <div className="inv inv-thumb" data-layout={layout} style={vars}>
        <Covers layout={layout} content={content} first={first} still art={template.art} eventCount={visibleEvents.length} />
      </div>
    );
  }

  const title = (() => { const n = namesOf(content); return n.b ? `${n.a} & ${n.b}` : n.a; })();

  // A static card is the finished artwork itself: show it with its music, nothing written over or under it.
  if (template.art?.fixed) {
    const toggle = () => { const a = audioRef.current; if (!a) return; if (a.paused) { a.volume = .6; a.play().then(() => setPlaying(true)).catch(() => {}); } else { a.pause(); setPlaying(false); } };
    return (
      <div ref={rootRef} className="inv inv-static" data-layout={layout} data-opened="true" style={vars}
        onPointerDown={e => { if (!playing && !(e.target as HTMLElement).closest(".inv-music")) toggle(); }}>
        <div className="inv-page"><Covers layout={layout} content={content} first={first} art={template.art} eventCount={visibleEvents.length} /></div>
        {content.musicUrl && (
          <>
            <audio ref={audioRef} src={content.musicUrl} loop preload="none" />
            <button type="button" className="inv-music" aria-pressed={playing} aria-label={playing ? "Pause music" : "Play music"} onClick={toggle}>
              <span className={`inv-eq ${playing ? "on" : ""}`}><i /><i /><i /></span>
            </button>
          </>
        )}
        {notice && <div className="inv-notice">{notice}</div>}
        {mode === "demo" && <Watermark />}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={`inv ${mode === "editor" ? "inv-embedded" : ""}`} data-layout={layout} data-opened={opened} style={vars}>
      {!opened && (
        <Openings layout={layout} content={content} guestName={guest?.name} art={template.art} first={first} eventCount={visibleEvents.length}
          onOpen={startMusic} onDone={() => setOpened(true)} />
      )}

      <div className="inv-page" aria-hidden={!opened}>
        {template.art?.scene
          ? <SceneStory spec={template.art.scene} content={content} events={visibleEvents} guest={guest} mode={mode} onStart={startMusic} />
          : template.art && template.art.variant === "full" && layout === "art" && !template.art.still
          ? <SceneStory spec={sceneFromArt(template.art)} content={content} events={visibleEvents} guest={guest} mode={mode} onStart={startMusic}
              cover={<ArtCard art={template.art} content={content} first={first} eventCount={visibleEvents.length} />} />
          : <Covers layout={layout} content={content} first={first} art={template.art} eventCount={visibleEvents.length} still={!!template.art?.still} />}

        <div className="inv-body">
          {guest && (
            <section className="inv-sec inv-guest rv">
              <p className="inv-kicker">Dear</p>
              <p className="inv-guest-name">{guest.name}</p>
              <p className="inv-text">
                {guest.seats > 1 ? `We have reserved ${guest.seats} seats for you` : "We have reserved a seat for you"}
                {visibleEvents.length > 0 && events.length > visibleEvents.length ? ` at the ${visibleEvents.length === 1 ? "function" : "functions"} below.` : "."}
              </p>
            </section>
          )}

          {content.kind === "wedding" && (content.verse || content.showBismillah) && layout !== "mehrab" && (
            <section className="inv-sec rv">
              {content.showBismillah && <p className="inv-bismillah" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>}
              {content.verse && <blockquote className="inv-verse">{content.verse}{content.verseSource && <cite>{content.verseSource}</cite>}</blockquote>}
            </section>
          )}
          {layout === "mehrab" && content.verse && (
            <section className="inv-sec rv">
              <blockquote className="inv-verse">{content.verse}{content.verseSource && <cite>{content.verseSource}</cite>}</blockquote>
            </section>
          )}

          <section className="inv-sec rv">
            <Divider layout={layout} />
            {content.message && <p className="inv-message">{content.message}</p>}
            {content.urduMessage && <p className="inv-urdu" lang="ur" dir="rtl">{content.urduMessage}</p>}
            {content.kind === "wedding" && (content.brideFamily || content.groomFamily) && (
              <div className="inv-families">
                <div>
                  <p className="inv-fam-name">{content.groomName}</p>
                  <p className="inv-fam-line">{content.groomFamily}</p>
                </div>
                <span className="inv-fam-amp">&amp;</span>
                <div>
                  <p className="inv-fam-name">{content.brideName}</p>
                  <p className="inv-fam-line">{content.brideFamily}</p>
                </div>
              </div>
            )}
          </section>

          {content.showCountdown && first && <Countdown event={first} />}

          {visibleEvents.length > 0 && (
            <section className="inv-sec inv-events">
              <h2 className="inv-h2 rv">{visibleEvents.length > 1 ? "The celebrations" : "The celebration"}</h2>
              <div className="inv-event-list">
                {visibleEvents.map((e, i) => <EventCard key={e.id} e={e} i={i} layout={layout} title={title} />)}
              </div>
            </section>
          )}

          {content.showRsvp && <Rsvp mode={mode} slug={slug} guest={guest} events={visibleEvents} rsvpBy={content.rsvpBy} />}

          {content.showWishes !== false && <Wishes mode={mode} slug={slug} guest={guest} initial={wishes} kind={content.kind} />}

          {content.contacts.filter(c => c.name || c.phone).length > 0 && (
            <section className="inv-sec rv">
              <h2 className="inv-h2">Get in touch</h2>
              <ul className="inv-contacts">
                {content.contacts.filter(c => c.name || c.phone).map((c, i) => (
                  <li key={i}>
                    <div>
                      <p className="inv-contact-name">{c.name}</p>
                      {c.relation && <p className="inv-contact-rel">{c.relation}</p>}
                    </div>
                    {c.phone && (
                      <div className="inv-contact-actions">
                        <a href={telLink(c.phone)} aria-label={`Call ${c.name}`}>Call</a>
                        <a href={waLink(c.phone)} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${c.name}`}>WhatsApp</a>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="inv-sec inv-closing rv">
            <Divider layout={layout} />
            {content.closing && <p className="inv-closing-line">{content.closing}</p>}
            {content.hashtag && <p className="inv-hashtag">{content.hashtag}</p>}
          </section>

          {brand && (
            <footer className="inv-footer">
              <a href="/" target="_blank" rel="noreferrer">Made with {brand}</a>
            </footer>
          )}
        </div>
      </div>

      {content.musicUrl && (
        <>
          <audio ref={audioRef} src={content.musicUrl} loop preload="none" />
          {opened && (
            <button type="button" className="inv-music" aria-pressed={playing} aria-label={playing ? "Pause music" : "Play music"}
              onClick={() => { const a = audioRef.current; if (!a) return; if (a.paused) { a.play().then(() => setPlaying(true)).catch(() => {}); } else { a.pause(); setPlaying(false); } }}>
              <span className={`inv-eq ${playing ? "on" : ""}`}><i /><i /><i /></span>
            </button>
          )}
        </>
      )}

      {notice && <div className="inv-notice">{notice}</div>}
      {mode === "demo" && <Watermark />}
    </div>
  );
}

function Divider({ layout }: { layout: Layout }) {
  if (layout === "mehrab") return <StarDivider />;
  if (layout === "curtain") return <div className="orn-center"><Flourish /></div>;
  if (layout === "floral") return <div className="orn-center"><LeafSprig className="orn-sprig" /></div>;
  if (layout === "mehndi") return <div className="orn-center orn-marigolds"><Marigold size={22} /><Marigold size={30} tone="var(--accent2)" /><Marigold size={22} /></div>;
  if (layout === "party") return <div className="orn-center orn-dots"><i /><i /><i /><i /><i /></div>;
  return <div className="orn-rule" />;
}

function EventCard({ e, i, layout, title }: { e: EventItem; i: number; layout: Layout; title: string }) {
  const p = dateParts(e.date);
  const map = mapLink(e);
  const cal = calendarLink(e, title);
  return (
    <article className="inv-event rv" style={{ ["--i" as string]: i }}>
      {layout === "mehrab" && <Star8 size={20} style={{ color: "var(--gold)", margin: "0 auto 10px", display: "block" }} />}
      <h3 className="inv-event-name">{e.name}</h3>
      <div className="inv-event-date">
        <span className="inv-ed-day">{p.day}</span>
        <span className="inv-ed-rest">
          <span>{p.month} {p.year}</span>
          <span>{fmtDay(e.date)}{e.startTime ? `, ${fmtTime(e.startTime)}` : ""}{e.endTime ? ` to ${fmtTime(e.endTime)}` : ""}</span>
        </span>
      </div>
      {(e.venue || e.address) && (
        <div className="inv-event-venue">
          {e.venue && <p className="inv-venue-name">{e.venue}</p>}
          {e.address && <p className="inv-venue-addr">{e.address}</p>}
        </div>
      )}
      {e.note && <p className="inv-event-note">{e.note}</p>}
      {e.dressCode && <p className="inv-event-dress">Dress code: {e.dressCode}</p>}
      <div className="inv-event-actions">
        {map && <a href={map} target="_blank" rel="noreferrer">Directions</a>}
        {cal && <a href={cal} target="_blank" rel="noreferrer">Add to calendar</a>}
      </div>
    </article>
  );
}

function Countdown({ event }: { event: EventItem }) {
  const target = parseDate(event)?.getTime() ?? 0;
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [target]);
  if (!target) return null;
  const s = Math.floor((left ?? 0) / 1000);
  const parts = [
    { v: Math.floor(s / 86400), l: "days" },
    { v: Math.floor((s % 86400) / 3600), l: "hours" },
    { v: Math.floor((s % 3600) / 60), l: "minutes" },
    { v: s % 60, l: "seconds" },
  ];
  return (
    <section className="inv-sec inv-countdown rv">
      <p className="inv-kicker">{left === 0 ? "The day is here" : `Until the ${event.name}`}</p>
      <div className="inv-cd">
        {parts.map(p => (
          <div key={p.l} className="inv-cd-cell">
            <span className="inv-cd-num" suppressHydrationWarning>{left === null ? "--" : String(p.v).padStart(2, "0")}</span>
            <span className="inv-cd-lab">{p.l}</span>
          </div>
        ))}
      </div>
      <p className="inv-cd-date">{fmtDate(event.date)}</p>
    </section>
  );
}

function Rsvp({ mode, slug, guest, events, rsvpBy }: { mode: InviteMode; slug?: string; guest?: GuestView | null; events: EventItem[]; rsvpBy: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [err, setErr] = useState("");
  const maxSeats = guest?.seats ?? 10;

  async function submit(form: HTMLFormElement) {
    const fd = new FormData(form);
    if (mode !== "live" || !slug) { setState("done"); return; }
    setState("sending");
    const res = await fetch("/api/rsvp", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        slug, token: guest?.token,
        name: String(fd.get("name") || guest?.name || ""),
        attending, count: Number(fd.get("count") || 1),
        eventIds: fd.getAll("events").map(String),
        message: String(fd.get("message") || ""),
      }),
    });
    if (res.ok) setState("done");
    else { const j = await res.json().catch(() => ({})); setErr(j.error || "Could not send your reply. Try again."); setState("error"); }
  }

  if (state === "done") {
    return (
      <section className="inv-sec inv-rsvp rv in">
        <h2 className="inv-h2">Thank you</h2>
        <p className="inv-text">{attending === "yes" ? "Your reply has been sent. We look forward to seeing you." : "Your reply has been sent. You will be missed."}</p>
        {mode !== "live" && <p className="inv-small">This is a preview. Replies are collected once the card is live.</p>}
      </section>
    );
  }

  return (
    <section className="inv-sec inv-rsvp rv">
      <h2 className="inv-h2">Will you join us?</h2>
      {rsvpBy && <p className="inv-small">Kindly reply by {fmtDate(rsvpBy)}</p>}
      <form className="inv-form" onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}>
        {!guest && (
          <label className="inv-field">
            <span>Your name</span>
            <input name="name" required maxLength={120} autoComplete="name" />
          </label>
        )}
        <div className="inv-toggle" role="radiogroup" aria-label="Attendance">
          <button type="button" role="radio" aria-checked={attending === "yes"} onClick={() => setAttending("yes")}>Joyfully attending</button>
          <button type="button" role="radio" aria-checked={attending === "no"} onClick={() => setAttending("no")}>Unable to attend</button>
        </div>
        {attending === "yes" && (
          <>
            <label className="inv-field">
              <span>Number of guests{guest ? ` (up to ${maxSeats})` : ""}</span>
              <select name="count" defaultValue={guest ? String(guest.seats) : "1"}>
                {Array.from({ length: maxSeats }).map((_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
            </label>
            {events.length > 1 && (
              <fieldset className="inv-field inv-checks">
                <legend>Which functions?</legend>
                {events.map(e => (
                  <label key={e.id}><input type="checkbox" name="events" value={e.id} defaultChecked /> {e.name}</label>
                ))}
              </fieldset>
            )}
          </>
        )}
        <label className="inv-field">
          <span>A note for the family (optional)</span>
          <textarea name="message" rows={3} maxLength={600} />
        </label>
        {state === "error" && <p className="inv-error" role="alert">{err}</p>}
        <button className="inv-btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send reply"}</button>
      </form>
    </section>
  );
}

const SAMPLE_WISHES = {
  wedding: [
    { name: "Khala Nasreen", message: "So much happiness for you both. May Allah bless this new beginning." },
    { name: "Bilal and Sara", message: "We cannot wait to celebrate with you. Counting the days." },
  ],
  other: [
    { name: "Ayesha", message: "Wishing you a wonderful day. We will be there." },
    { name: "The Siddiqui family", message: "Congratulations and lots of love from all of us." },
  ],
};

function Wishes({ mode, slug, guest, initial, kind }: { mode: InviteMode; slug?: string; guest?: GuestView | null; initial?: { name: string; message: string }[]; kind: Content["kind"] }) {
  const [list, setList] = useState(initial ?? (mode === "live" ? [] : kind === "wedding" ? SAMPLE_WISHES.wedding : SAMPLE_WISHES.other));
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [showAll, setShowAll] = useState(false);
  const title = kind === "wedding" ? "Wishes and duas" : "Wishes";

  async function submit(form: HTMLFormElement) {
    const fd = new FormData(form);
    const name = String(fd.get("name") || guest?.name || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name || message.length < 2) { setErr("Add your name and a few words."); setState("error"); return; }
    if (mode !== "live" || !slug) { setList(l => [{ name, message }, ...l]); setState("done"); form.reset(); return; }
    setState("sending");
    const res = await fetch("/api/wishes", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ slug, token: guest?.token, name, message }) });
    if (res.ok) { setList(l => [{ name, message }, ...l]); setState("done"); form.reset(); }
    else { const j = await res.json().catch(() => ({})); setErr(j.error || "Could not send your wish. Try again."); setState("error"); }
  }

  const shown = showAll ? list : list.slice(0, 6);
  return (
    <section className="inv-sec inv-wishes rv">
      <h2 className="inv-h2">{title}</h2>
      <p className="inv-small" style={{ marginTop: 12, marginBottom: 22, position: "relative" }}>Leave a message for the family. It stays on this invitation as a keepsake.</p>
      {shown.length > 0 && (
        <ul className="inv-wish-list">
          {shown.map((w, i) => (
            <li key={`${w.name}-${i}`}>
              <p className="inv-wish-msg">{w.message}</p>
              <p className="inv-wish-name">{w.name}</p>
            </li>
          ))}
        </ul>
      )}
      {list.length > 6 && !showAll && <button type="button" className="inv-linkbtn" onClick={() => setShowAll(true)}>Show all {list.length} wishes</button>}
      {state === "done" ? (
        <p className="inv-text" style={{ marginTop: 18 }}>Thank you. Your wish has been added.{mode !== "live" ? " (Preview only: wishes are saved once the invitation is live.)" : ""}</p>
      ) : (
        <form className="inv-form" style={{ marginTop: 22 }} onSubmit={(e) => { e.preventDefault(); submit(e.currentTarget); }}>
          {!guest && <label className="inv-field"><span>Your name</span><input name="name" maxLength={80} autoComplete="name" /></label>}
          <label className="inv-field"><span>Your message</span><textarea name="message" rows={3} maxLength={500} /></label>
          {state === "error" && <p className="inv-error" role="alert">{err}</p>}
          <button className="inv-btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Leave a wish"}</button>
        </form>
      )}
    </section>
  );
}

/** Faint diagonal Noor-e-Rasm marks over sample and unpaid cards. Paid, live cards never show it. */
function Watermark() {
  const rows = Array.from({ length: 14 }, (_, r) => r);
  return (
    <div className="nr-wm" aria-hidden>
      <div className="nr-wm-grid">
        {rows.map(r => (
          <div key={r} className="nr-wm-row" style={{ marginLeft: r % 2 ? "-9em" : 0 }}>
            {Array.from({ length: 6 }, (_, i) => <span key={i}>{(r + i) % 2 ? "noorerasm.com" : "NOOR-E-RASM"}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
}
