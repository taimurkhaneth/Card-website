"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import type { Content, EventItem } from "@/lib/types";
import type { EditorInv } from "./types";

export function SharePanel({ inv, events, content, goActivate }: { inv: EditorInv; events: EventItem[]; content: Content; goActivate: () => void }) {
  const [origin, setOrigin] = useState("");
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);
  const main = `${origin}/i/${inv.slug}`;
  useEffect(() => { if (origin) QRCode.toDataURL(main, { width: 520, margin: 1, color: { dark: "#2F3B2C", light: "#FFFFFF" } }).then(setQr); }, [main, origin]);
  const copy = (t: string, k: string) => navigator.clipboard.writeText(t).then(() => { setCopied(k); setTimeout(() => setCopied(""), 1800); });
  const message = `${content.kind === "wedding" ? "You are invited to the wedding of" : "You are invited to"} ${inv.title}.\n\n${main}`;

  return (
    <div className="grid gap-6">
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
