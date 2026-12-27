"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Invitation from "@/components/invite/Invitation";
import type { Content, Contact, EventItem, TemplateRow } from "@/lib/types";
import { saveInvitation } from "@/app/actions/invitations";
import type { EditorGuest, EditorInv, EditorOrder, EditorRsvp, EditorWish, PayInfo } from "./types";
import { GuestsPanel } from "./GuestsPanel";
import { RepliesPanel } from "./RepliesPanel";
import { SharePanel } from "./SharePanel";
import { CheckoutPanel } from "./CheckoutPanel";
import { DesignPanel } from "./DesignPanel";
import { Upload } from "./Upload";

type Props = {
  inv: EditorInv; template: TemplateRow; templates: TemplateRow[]; events: EventItem[]; guests: EditorGuest[]; rsvps: EditorRsvp[]; wishes: EditorWish[];
  orders: EditorOrder[]; pay: PayInfo; siteUrl: string; brand: string; initialTab?: string; welcome?: boolean;
};

const FUNCTION_NAMES = ["Dholki", "Mayun", "Mehndi", "Nikkah", "Baraat", "Nikkah & Baraat", "Rukhsati", "Walima", "Qawwali Night", "Engagement", "Birthday party", "Aqiqah"];

export function Editor(p: Props) {
  const router = useRouter();
  const [content, setContent] = useState<Content>(p.inv.content);
  const [events, setEvents] = useState<EventItem[]>(p.events);
  const [dirty, setDirty] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const tabs = useMemo(() => [
    ["card", "Wording"], ["functions", "Functions"], ["design", "Design"], ["guests", "Guests"], ["replies", "Replies"], ["share", "Share"],
    ["activate", p.inv.plan === "none" ? "Activate" : "Plan"],
  ] as const, [p.inv.plan]);
  const [tab, setTab] = useState<string>(tabs.some(t => t[0] === p.initialTab) ? p.initialTab! : "card");
  const [showPreview, setShowPreview] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [welcome, setWelcome] = useState(!!p.welcome);

  useEffect(() => {
    const onBefore = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); } };
    window.addEventListener("beforeunload", onBefore);
    return () => window.removeEventListener("beforeunload", onBefore);
  }, [dirty]);

  const set = <K extends keyof Content>(k: K, v: Content[K]) => { setContent(c => ({ ...c, [k]: v })); setDirty(true); };
  const setEv = (i: number, patch: Partial<EventItem>) => { setEvents(list => list.map((e, j) => j === i ? { ...e, ...patch } : e)); setDirty(true); };

  const save = () => start(async () => {
    const res = await saveInvitation(p.inv.id, { content, events });
    if (res?.ok) { setEvents(res.events); setDirty(false); setSavedAt(res.savedAt); router.refresh(); }
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); if (dirty) save(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const isWedding = content.kind === "wedding";
  const notice = p.inv.plan === "none" ? "Preview. Activate the card to share it." : undefined;

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-5 py-6 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_420px] gap-8">
      <div className="min-w-0">
        {/* Title bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="min-w-0">
            <Link href="/dashboard" className="text-sm text-ink-soft hover:text-anaar">My invitations</Link>
            <h1 className="font-display text-[32px] leading-tight truncate">{p.inv.title}</h1>
            <p className="text-sm text-ink-soft">
              {p.template.name} design.{" "}
              {p.inv.plan === "none" ? "Draft, not shared yet." : p.inv.status === "paused" ? "Paused." : `Live, opened ${p.inv.views} times.`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-ink-soft sm:min-w-[110px] sm:text-right" aria-live="polite">
              {pending ? "Saving" : dirty ? "Unsaved changes" : savedAt ? "All changes saved" : ""}
            </span>
            <button type="button" onClick={save} disabled={!dirty || pending} className="btn btn-primary btn-sm">Save changes</button>
            <button type="button" onClick={() => setShowPreview(s => !s)} className="btn btn-ghost btn-sm lg:hidden">{showPreview ? "Hide preview" : "Preview"}</button>
          </div>
        </div>

        {welcome && (
          <div className="panel p-5 mb-5 border-l-4 border-l-gota flex gap-4 items-start">
            <div className="flex-1">
              <p className="font-semibold">Your card is ready to fill in</p>
              <p className="text-ink-soft text-[15px] mt-1">We have put sample names and functions in so you can see how it looks. Replace them with your own, press Save, and watch the preview <span className="hidden lg:inline">on the right</span><span className="lg:hidden">with the Preview button</span>. When you are happy, activate it from the last tab.</p>
            </div>
            <button type="button" onClick={() => setWelcome(false)} className="text-ink-soft hover:text-kohl text-sm">Close</button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#E6D0C9] mb-6 -mx-1 px-1" role="tablist">
          {tabs.map(([k, label]) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
              className={`px-4 py-3 text-[15px] whitespace-nowrap border-b-2 -mb-px transition ${tab === k ? "border-anaar text-anaar font-semibold" : "border-transparent text-ink-soft hover:text-kohl"}`}>
              {label}
              {k === "replies" && p.rsvps.length + p.wishes.length > 0 && <span className="ml-1.5 text-xs bg-anaar text-white rounded-full px-1.5 py-0.5">{p.rsvps.length + p.wishes.length}</span>}
            </button>
          ))}
        </div>

        {tab === "card" && (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
            <Section title={isWedding ? "The couple" : content.kind === "birthday" ? "Who is it for" : "The occasion"}>
              {isWedding ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Groom's name"><input className="input" value={content.groomName} onChange={e => set("groomName", e.target.value)} /></Field>
                  <Field label="Bride's name"><input className="input" value={content.brideName} onChange={e => set("brideName", e.target.value)} /></Field>
                  <Field label="Groom's family line"><input className="input" value={content.groomFamily} onChange={e => set("groomFamily", e.target.value)} placeholder="Son of Mr. & Mrs. ..." /></Field>
                  <Field label="Bride's family line"><input className="input" value={content.brideFamily} onChange={e => set("brideFamily", e.target.value)} placeholder="Daughter of Mr. & Mrs. ..." /></Field>
                </div>
              ) : content.kind === "birthday" ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name"><input className="input" value={content.personName} onChange={e => set("personName", e.target.value)} /></Field>
                  <Field label="Turning (age)"><input className="input" value={content.ageText} onChange={e => set("ageText", e.target.value)} placeholder="5" /></Field>
                </div>
              ) : (
                <Field label="Title"><input className="input" value={content.eventTitle} onChange={e => set("eventTitle", e.target.value)} /></Field>
              )}
            </Section>

            <Section title="Wording">
              <div className="grid gap-4">
                <Field label="Opening line" hint="Shown above the names on the cover"><input className="input" value={content.intro} onChange={e => set("intro", e.target.value)} /></Field>
                {isWedding && (
                  <>
                    <label className="flex items-center gap-3 text-[15px]"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={content.showBismillah} onChange={e => set("showBismillah", e.target.checked)} /> Show Bismillah at the top</label>
                    <div className="grid sm:grid-cols-[1fr_200px] gap-4">
                      <Field label="Verse or quote"><textarea className="input" rows={2} value={content.verse} onChange={e => set("verse", e.target.value)} /></Field>
                      <Field label="Source"><input className="input" value={content.verseSource} onChange={e => set("verseSource", e.target.value)} /></Field>
                    </div>
                  </>
                )}
                <Field label="Invitation message"><textarea className="input" rows={3} value={content.message} onChange={e => set("message", e.target.value)} /></Field>
                <Field label="Urdu line (optional)"><textarea className="input font-urdu text-lg leading-[2.2]" dir="rtl" lang="ur" rows={2} value={content.urduMessage} onChange={e => set("urduMessage", e.target.value)} /></Field>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Closing line"><input className="input" value={content.closing} onChange={e => set("closing", e.target.value)} /></Field>
                  <Field label="Hashtag"><input className="input" value={content.hashtag} onChange={e => set("hashtag", e.target.value)} /></Field>
                </div>
              </div>
            </Section>

            <Section title="Contacts for guests" hint="Shown with Call and WhatsApp buttons">
              <div className="grid gap-3">
                {content.contacts.map((c, i) => (
                  <div key={i} className="grid sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-end">
                    <Field label="Name"><input className="input" value={c.name} onChange={e => set("contacts", content.contacts.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} /></Field>
                    <Field label="Relation"><input className="input" value={c.relation} onChange={e => set("contacts", content.contacts.map((x, j) => j === i ? { ...x, relation: e.target.value } : x))} placeholder="Bride's family" /></Field>
                    <Field label="Phone"><input className="input" inputMode="tel" value={c.phone} onChange={e => set("contacts", content.contacts.map((x, j) => j === i ? { ...x, phone: e.target.value } : x))} /></Field>
                    <button type="button" className="btn btn-ghost btn-sm mb-0.5" onClick={() => set("contacts", content.contacts.filter((_, j) => j !== i))}>Remove</button>
                  </div>
                ))}
                {content.contacts.length < 6 && (
                  <button type="button" className="btn btn-ghost btn-sm w-fit" onClick={() => set("contacts", [...content.contacts, { name: "", relation: "", phone: "" } as Contact])}>Add a contact</button>
                )}
              </div>
            </Section>

            <Section title="Photo and music">
              <div className="grid sm:grid-cols-2 gap-6">
                <Upload kind="image" label="Cover photo" hint="Used by photo designs such as Reel" value={content.coverPhoto} onChange={v => set("coverPhoto", v)} />
                <Upload kind="audio" label="Music" hint="MP3 up to 12 MB. Plays after the guest opens the card." value={content.musicUrl} onChange={v => set("musicUrl", v)} />
              </div>
            </Section>

            <Section title="On the card">
              <div className="grid gap-3 text-[15px]">
                <label className="flex items-center gap-3"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={content.showCountdown} onChange={e => set("showCountdown", e.target.checked)} /> Countdown to the first function</label>
                <label className="flex items-center gap-3"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={content.showRsvp} onChange={e => set("showRsvp", e.target.checked)} /> Ask guests to reply (RSVP)</label>
                <label className="flex items-center gap-3"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={content.showWishes !== false} onChange={e => set("showWishes", e.target.checked)} /> Wishes wall, where guests leave messages for you</label>
                {content.showRsvp && (
                  <Field label="Reply by (optional)"><input type="date" className="input max-w-[220px]" value={content.rsvpBy} onChange={e => set("rsvpBy", e.target.value)} /></Field>
                )}
              </div>
            </Section>
          </div>
        )}

        {tab === "functions" && (
          <div className="grid gap-4">
            <datalist id="fn-names">{FUNCTION_NAMES.map(n => <option key={n} value={n} />)}</datalist>
            {events.map((e, i) => (
              <div key={e.id || i} className="panel p-5">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <input className="font-display text-2xl bg-transparent border-b border-dashed border-[#D8BFB6] focus:border-anaar outline-none w-full max-w-[320px]" list="fn-names" value={e.name} onChange={ev => setEv(i, { name: ev.target.value })} aria-label="Function name" />
                  <div className="flex gap-1 shrink-0">
                    <IconBtn label="Move up" disabled={i === 0} onClick={() => { setEvents(l => { const c = [...l]; [c[i - 1], c[i]] = [c[i], c[i - 1]]; return c; }); setDirty(true); }}>↑</IconBtn>
                    <IconBtn label="Move down" disabled={i === events.length - 1} onClick={() => { setEvents(l => { const c = [...l]; [c[i + 1], c[i]] = [c[i], c[i + 1]]; return c; }); setDirty(true); }}>↓</IconBtn>
                    <IconBtn label="Remove function" onClick={() => { if (confirm(`Remove ${e.name}?`)) { setEvents(l => l.filter((_, j) => j !== i)); setDirty(true); } }}>×</IconBtn>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <Field label="Date"><input type="date" className="input" value={e.date} onChange={ev => setEv(i, { date: ev.target.value })} /></Field>
                  <Field label="Starts"><input type="time" className="input" value={e.startTime} onChange={ev => setEv(i, { startTime: ev.target.value })} /></Field>
                  <Field label="Ends (optional)"><input type="time" className="input" value={e.endTime} onChange={ev => setEv(i, { endTime: ev.target.value })} /></Field>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 mt-3">
                  <Field label="Venue"><input className="input" value={e.venue} onChange={ev => setEv(i, { venue: ev.target.value })} /></Field>
                  <Field label="Address"><input className="input" value={e.address} onChange={ev => setEv(i, { address: ev.target.value })} /></Field>
                  <Field label="Google Maps link (optional)" hint="Paste a pin link. Without one we search the venue name."><input className="input" value={e.mapUrl} onChange={ev => setEv(i, { mapUrl: ev.target.value })} placeholder="https://maps.app.goo.gl/..." /></Field>
                  <Field label="Dress code (optional)"><input className="input" value={e.dressCode} onChange={ev => setEv(i, { dressCode: ev.target.value })} /></Field>
                </div>
                <div className="mt-3"><Field label="Note (optional)"><input className="input" value={e.note} onChange={ev => setEv(i, { note: ev.target.value })} placeholder="Nikkah at 7:30 pm, dinner after Isha" /></Field></div>
              </div>
            ))}
            <button type="button" className="btn btn-ghost w-fit" onClick={() => { setEvents(l => [...l, { id: `new-${Date.now()}`, name: "New function", date: "", startTime: "19:00", endTime: "", venue: "", address: "", mapUrl: "", dressCode: "", note: "" }]); setDirty(true); }}>
              Add a function
            </button>
          </div>
        )}

        {tab === "design" && <DesignPanel invId={p.inv.id} current={p.template} templates={p.templates} content={content} events={events} paid={p.inv.plan !== "none"} onChanged={() => { setPreviewKey(k => k + 1); router.refresh(); }} />}
        {tab === "guests" && <GuestsPanel inv={p.inv} events={events} guests={p.guests} goActivate={() => setTab("activate")} dirty={dirty} />}
        {tab === "replies" && <RepliesPanel invId={p.inv.id} events={events} rsvps={p.rsvps} guests={p.guests} wishes={p.wishes} />}
        {tab === "share" && <SharePanel inv={p.inv} events={events} content={content} goActivate={() => setTab("activate")} />}
        {tab === "activate" && <CheckoutPanel inv={p.inv} template={p.template} pay={p.pay} orders={p.orders} />}
      </div>

      {/* Live preview */}
      <aside className={`${showPreview ? "fixed inset-0 z-40 bg-kohl/70 grid place-items-center p-4" : "hidden"} lg:static lg:bg-transparent lg:p-0 lg:block`}>
        <div className="lg:sticky lg:top-[84px]">
          <div className="phone mx-auto w-[min(100%,404px)]">
            <div className="phone-screen h-[min(780px,calc(100svh-140px))] overflow-y-auto overscroll-contain bg-white">
              <Invitation key={`${p.template.id}-${previewKey}`} mode="editor" template={p.template} content={content} events={events} notice={notice} />
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-3">
            <a href={`/i/${p.inv.slug}`} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm bg-white">Open full card</a>
            {showPreview && <button type="button" className="btn btn-dark btn-sm lg:hidden" onClick={() => setShowPreview(false)}>Close</button>}
          </div>
          {dirty && <p className="text-center text-xs text-ink-soft mt-2">The preview shows unsaved changes. Save to update the live card.</p>}
        </div>
      </aside>
    </div>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="panel p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="font-semibold text-lg">{title}</h2>
        {hint && <p className="text-sm text-ink-soft">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && <small className="text-xs text-ink-soft">{hint}</small>}
    </label>
  );
}

function IconBtn({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick}
      className="w-9 h-9 rounded-full ring-1 ring-[#E6D0C9] grid place-items-center text-lg hover:ring-kohl disabled:opacity-30">{children}</button>
  );
}
