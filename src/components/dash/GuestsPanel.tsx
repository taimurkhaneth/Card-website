"use client";
import { useEffect, useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { EventItem } from "@/lib/types";
import { editGuest, importGuests, removeGuest } from "@/app/actions/invitations";
import { waLink } from "@/lib/format";
import type { EditorGuest, EditorInv } from "./types";

export function GuestsPanel({ inv, events, guests, goActivate, dirty }: { inv: EditorInv; events: EventItem[]; guests: EditorGuest[]; goActivate: () => void; dirty: boolean }) {
  const router = useRouter();
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const [text, setText] = useState("");
  const [sel, setSel] = useState<string[]>([]);
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [template, setTemplate] = useState("Assalam o Alaikum {name}, you are invited to {title}. Please open your card here: {link}");
  const savedEvents = events.filter(e => !e.id.startsWith("new-"));

  const filtered = useMemo(() => guests.filter(g => g.name.toLowerCase().includes(q.toLowerCase())), [guests, q]);
  const totals = useMemo(() => ({
    families: guests.length,
    seats: guests.reduce((a, g) => a + g.seats, 0),
    opened: guests.filter(g => g.opens > 0).length,
    replied: guests.filter(g => g.rsvp).length,
  }), [guests]);

  if (inv.plan !== "guests") {
    return (
      <div className="panel p-8 text-center">
        <p className="font-display text-3xl">Personal links for every family</p>
        <p className="text-ink-soft mt-3 max-w-[52ch] mx-auto">With the guest list plan, each family gets a card with their own name, only the functions you invite them to and the seats you hold for them. You see who opened it and who is coming.</p>
        <button type="button" className="btn btn-primary mt-6" onClick={goActivate}>{inv.plan === "none" ? "Activate with guest list" : "Upgrade to guest list"}</button>
      </div>
    );
  }

  const linkFor = (g: EditorGuest) => `${origin}/i/${inv.slug}/${g.token}`;
  const msgFor = (g: EditorGuest) => template.replaceAll("{name}", g.name).replaceAll("{title}", inv.title).replaceAll("{link}", linkFor(g));

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[["Families", totals.families], ["Seats", totals.seats], ["Opened", totals.opened], ["Replied", totals.replied]].map(([l, v]) => (
          <div key={l} className="panel p-4"><p className="text-sm text-ink-soft">{l}</p><p className="font-display text-3xl leading-none mt-1">{v}</p></div>
        ))}
      </div>

      <section className="panel p-5 sm:p-6">
        <h2 className="font-semibold text-lg">Add guests</h2>
        <p className="text-sm text-ink-soft mb-3">One guest or family per line. Add the seats and a phone number after a comma if you like, for example: <code className="bg-[#F6EEEF] px-1.5 rounded">Rehman family, 4, 0300 1234567</code></p>
        <textarea className="input font-mono text-sm" rows={5} value={text} onChange={e => setText(e.target.value)} placeholder={"Rehman family, 4, 03001234567\nKhala Nasreen, 2\nUsman & Hira"} />
        {savedEvents.length > 1 && (
          <fieldset className="mt-3">
            <legend className="text-sm text-ink-soft mb-2">Invite them to</legend>
            <div className="flex flex-wrap gap-2">
              {savedEvents.map(e => {
                const on = sel.length === 0 || sel.includes(e.id);
                return (
                  <button key={e.id} type="button" aria-pressed={on}
                    onClick={() => setSel(s => { const base = s.length === 0 ? savedEvents.map(x => x.id) : s; return base.includes(e.id) ? base.filter(x => x !== e.id) : [...base, e.id]; })}
                    className={`px-3 py-1.5 rounded-full text-sm ring-1 ${on ? "bg-kohl text-white ring-kohl" : "ring-[#D5C6CA] text-ink-soft"}`}>{e.name}</button>
                );
              })}
            </div>
            <p className="text-xs text-ink-soft mt-2">{sel.length === 0 || sel.length === savedEvents.length ? "All functions" : `${sel.length} of ${savedEvents.length} functions`}</p>
          </fieldset>
        )}
        {dirty && <p className="text-sm text-[#7A5A1E] mt-3">Save your changes first so new functions can be chosen here.</p>}
        <div className="flex items-center gap-3 mt-4">
          <button type="button" className="btn btn-primary btn-sm" disabled={pending || !text.trim()} onClick={() => start(async () => {
            const ids = sel.length === savedEvents.length ? [] : sel;
            const r = await importGuests(inv.id, text, ids);
            if (r.ok) { setText(""); setMsg(`Added ${r.added} ${r.added === 1 ? "guest" : "guests"}.`); router.refresh(); } else setMsg(r.error || "Could not add guests.");
          })}>Add to list</button>
          {msg && <p className="text-sm text-ink-soft" aria-live="polite">{msg}</p>}
        </div>
      </section>

      <section className="panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-semibold text-lg">Guest list</h2>
          <input className="input !w-56" placeholder="Search guests" value={q} onChange={e => setQ(e.target.value)} aria-label="Search guests" />
        </div>
        <details className="mb-4">
          <summary className="text-sm text-anaar font-medium">WhatsApp message wording</summary>
          <textarea className="input mt-2 text-sm" rows={2} value={template} onChange={e => setTemplate(e.target.value)} />
          <p className="text-xs text-ink-soft mt-1">{"{name}"} becomes the guest&rsquo;s name, {"{link}"} their personal card, {"{title}"} the card title.</p>
        </details>
        {guests.length === 0 ? <p className="text-ink-soft">No guests yet. Add some above.</p> : (
          <div className="overflow-x-auto -mx-5 sm:-mx-6">
            <table className="w-full text-[15px] min-w-[720px]">
              <thead>
                <tr className="text-left text-sm text-ink-soft border-b border-[#EADDE0]">
                  <th className="font-medium py-2 pl-5 sm:pl-6">Guest</th><th className="font-medium">Seats</th><th className="font-medium">Functions</th><th className="font-medium">Status</th><th className="font-medium pr-5 sm:pr-6 text-right">Send</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(g => editing === g.id ? (
                  <GuestEdit key={g.id} g={g} events={savedEvents} onCancel={() => setEditing(null)} onSave={(v) => start(async () => { await editGuest(inv.id, g.id, v); setEditing(null); router.refresh(); })}
                    onDelete={() => { if (confirm(`Remove ${g.name}?`)) start(async () => { await removeGuest(inv.id, g.id); setEditing(null); router.refresh(); }); }} />
                ) : (
                  <tr key={g.id} className="border-b border-[#F1E7E9] align-top">
                    <td className="py-3 pl-5 sm:pl-6">
                      <button type="button" className="font-medium hover:text-anaar text-left" onClick={() => setEditing(g.id)}>{g.name}</button>
                      {g.phone && <p className="text-sm text-ink-soft">{g.phone}</p>}
                    </td>
                    <td className="py-3">{g.seats}</td>
                    <td className="py-3 text-sm text-ink-soft max-w-[200px]">{g.eventIds.length === 0 ? "All" : savedEvents.filter(e => g.eventIds.includes(e.id)).map(e => e.name).join(", ")}</td>
                    <td className="py-3 text-sm">
                      {g.rsvp ? (g.rsvp.attending === "yes" ? <span className="text-mehndi font-medium">Coming, {g.rsvp.count}</span> : <span className="text-anaar font-medium">Not coming</span>)
                        : g.opens > 0 ? <span className="text-ink-soft">Opened {g.opens}×</span> : <span className="text-ink-soft/70">Not opened</span>}
                    </td>
                    <td className="py-3 pr-5 sm:pr-6">
                      <div className="flex justify-end gap-1.5">
                        <button type="button" className="btn btn-ghost btn-sm !px-3" onClick={() => navigator.clipboard.writeText(linkFor(g)).then(() => setMsg(`Copied ${g.name}'s link`))}>Copy link</button>
                        <a className="btn btn-sm !px-3 bg-[#1FAF5A] text-white hover:bg-[#178a47]" target="_blank" rel="noreferrer"
                          href={g.phone ? waLink(g.phone, msgFor(g)) : `https://wa.me/?text=${encodeURIComponent(msgFor(g))}`}>WhatsApp</a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function GuestEdit({ g, events, onSave, onCancel, onDelete }: { g: EditorGuest; events: EventItem[]; onSave: (v: { name: string; phone: string; seats: number; eventIds: string[] }) => void; onCancel: () => void; onDelete: () => void }) {
  const [name, setName] = useState(g.name);
  const [phone, setPhone] = useState(g.phone);
  const [seats, setSeats] = useState(g.seats);
  const [ids, setIds] = useState<string[]>(g.eventIds.length ? g.eventIds : events.map(e => e.id));
  return (
    <tr className="border-b border-[#F1E7E9] bg-[#FBF7F7]">
      <td colSpan={5} className="p-4 sm:px-6">
        <div className="grid sm:grid-cols-[1fr_1fr_100px] gap-3">
          <label className="field"><span>Name</span><input className="input" value={name} onChange={e => setName(e.target.value)} /></label>
          <label className="field"><span>Phone</span><input className="input" value={phone} onChange={e => setPhone(e.target.value)} /></label>
          <label className="field"><span>Seats</span><input type="number" min={1} max={50} className="input" value={seats} onChange={e => setSeats(Number(e.target.value))} /></label>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {events.map(e => (
            <label key={e.id} className="flex items-center gap-2 text-sm bg-white ring-1 ring-[#E3D3D6] rounded-full px-3 py-1.5">
              <input type="checkbox" className="accent-anaar" checked={ids.includes(e.id)} onChange={() => setIds(s => s.includes(e.id) ? s.filter(x => x !== e.id) : [...s, e.id])} /> {e.name}
            </label>
          ))}
        </div>
        <div className="flex gap-2 mt-4">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onSave({ name, phone, seats, eventIds: ids.length === events.length ? [] : ids })}>Save guest</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>Cancel</button>
          <button type="button" className="btn btn-ghost btn-sm ml-auto text-anaar" onClick={onDelete}>Remove guest</button>
        </div>
      </td>
    </tr>
  );
}
