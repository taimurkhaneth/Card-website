"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import type { Content, EventItem } from "@/lib/types";
import type { EditorInv } from "./types";
import { saveCardLink } from "@/app/actions/invitations";
import { useRouter } from "next/navigation";

export function SharePanel({ inv, events, content, goActivate }: { inv: EditorInv; events: EventItem[]; content: Content; goActivate: () => void }) {
  const [origin, setOrigin] = useState("");
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const router = useRouter();
  const [name, setName] = useState(inv.link ?? "");
  const [linkMsg, setLinkMsg] = useState<{ ok?: string; error?: string }>({});
  const main = inv.link ? `${origin}/${inv.link}` : `${origin}/i/${inv.slug}`;
  const saveName = async () => { const r = await saveCardLink(inv.id, name); setLinkMsg(r); if (r.ok) { setName(r.ok); router.refresh(); } };
  useEffect(() => { if (origin) QRCode.toDataURL(main, { width: 520, margin: 1, color: { dark: "#2F3B2C", light: "#FFFFFF" } }).then(setQr); }, [main, origin]);
  const copy = (t: string, k: string) => navigator.clipboard.writeText(t).then(() => { setCopied(k); setTimeout(() => setCopied(""), 1800); });
  const message = `${content.kind === "wedding" ? "You are invited to the wedding of" : "You are invited to"} ${inv.title}.\n\n${main}`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {inv.plan === "none" && (
        <div className="panel p-5 border-l-4 border-l-gota flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px]">These links only open for you until the card is activated. Guests will see a &ldquo;not live yet&rdquo; page.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={goActivate}>Activate the card</button>
        </div>
      )}
      <section className="panel p-5 sm:p-6 grid sm:grid-cols-[1fr_180px] gap-6 items-start">
        <div>
          <h2 className="font-semibold text-lg">Link to the full card</h2>
          <p className="text-sm text-ink-soft mb-3">Use this in family groups. Everyone sees every function.</p>
          <div className="flex gap-2">
            <input readOnly className="input font-mono text-sm" value={main} onFocus={e => e.currentTarget.select()} aria-label="Card link" />
            <button type="button" className="btn btn-dark btn-sm" onClick={() => copy(main, "main")}>{copied === "main" ? "Copied" : "Copy"}</button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <a className="btn btn-sm bg-[#1FAF5A] text-white hover:bg-[#178a47]" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(message)}`}>Send on WhatsApp</a>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => copy(message, "msg")}>{copied === "msg" ? "Copied" : "Copy message"}</button>
          </div>
        </div>
        <div className="text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {qr ? <img src={qr} alt="QR code for the card" className="w-[180px] h-[180px] rounded-lg ring-1 ring-[#E2D8C2]" /> : <div className="w-[180px] h-[180px]" />}
          {qr && <a href={qr} download={`${inv.slug}-qr.png`} className="text-sm text-anaar font-medium inline-block mt-2">Download QR code</a>}
          <p className="text-xs text-ink-soft mt-1">Print it on a few paper cards for elders</p>
        </div>
      </section>
      <section className="panel p-5 sm:p-6">
        <h2 className="font-semibold text-lg">Your own short link</h2>
        <p className="text-sm text-ink-soft mb-3">Pick a name that&apos;s easy to say out loud, like your names. Old links keep working.</p>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] text-ink-soft">{origin.replace(/^https?:\/\//, "") || "noorerasm.com"}/</span>
          <input value={name} onChange={e => setName(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))} placeholder="ali-mahnoor" aria-label="Short link name" className="input !w-56 font-mono text-sm" />
          <button type="button" className="btn btn-dark btn-sm" onClick={saveName} disabled={name.length < 3}>Save link</button>
        </div>
        {linkMsg.error && <p className="text-sm text-anaar mt-2" role="alert">{linkMsg.error}</p>}
        {linkMsg.ok && <p className="text-sm text-emerald-700 mt-2" role="status">Saved. Your card is now at {origin.replace(/^https?:\/\//, "")}/{linkMsg.ok}</p>}
      </section>
      <section className="panel p-5 sm:p-6">
        <h2 className="font-semibold text-lg">A link for each function</h2>
        <p className="text-sm text-ink-soft mb-4">Send only the Walima to colleagues, or only the Mehndi to friends.</p>
        <ul className="grid gap-2">
          {events.filter(e => !e.id.startsWith("new-")).map(e => {
            const url = `${main}?f=${e.id}`;
            return (
              <li key={e.id} className="flex items-center justify-between gap-3 py-2 border-b border-[#F3E6E0] last:border-0">
                <span className="font-medium">{e.name}</span>
                <span className="flex gap-2">
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => copy(url, e.id)}>{copied === e.id ? "Copied" : "Copy link"}</button>
                  <a className="btn btn-ghost btn-sm" href={url} target="_blank" rel="noreferrer">Open</a>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      {inv.plan === "guests" && <p className="text-[15px] text-ink-soft">Personal links for each guest are in the Guests tab.</p>}
    </div>
  );
}
