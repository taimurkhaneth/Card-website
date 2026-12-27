"use client";
import { useEffect, useState } from "react";
import type { WaState } from "@/lib/wa";

/** Shows a WhatsApp number's connection: the QR code to scan, or who is connected. Polls while connecting. */
export function WaConnect({ status, connect, disconnect, label = "your WhatsApp" }: { status: () => Promise<WaState>; connect: () => Promise<WaState>; disconnect: () => Promise<void>; label?: string }) {
  const [s, setS] = useState<WaState | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { status().then(setS); }, [status]);
  useEffect(() => {
    if (!s || !["starting", "qr"].includes(s.state)) return;
    const t = setInterval(() => status().then(setS), 3000);
    return () => clearInterval(t);
  }, [s, status]);
  if (!s) return <p className="text-sm text-ink-soft">Checking WhatsApp…</p>;
  if (s.state === "unavailable") return <p className="text-sm text-anaar">The WhatsApp service isn&apos;t running right now. Try again in a few minutes.</p>;
  if (s.state === "ready") return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-800 px-3 py-1.5 text-sm ring-1 ring-emerald-200"><span className="h-2 w-2 rounded-full bg-emerald-500" />Connected: +{s.me?.number}{s.me?.name ? ` (${s.me.name})` : ""}</span>
      <button type="button" className="text-sm text-anaar hover:underline" disabled={busy} onClick={async () => { if (!confirm(`Disconnect ${label}? Messages still waiting will be cancelled.`)) return; setBusy(true); await disconnect(); setS(await status()); setBusy(false); }}>Disconnect</button>
    </div>
  );
  if (s.state === "qr" && s.qr) return (
    <div className="flex flex-wrap gap-5 items-start">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.qr} alt="QR code to link WhatsApp" className="w-[220px] h-[220px] rounded-xl ring-1 ring-[#E2D8C2] bg-white p-2" />
      <ol className="text-[15px] grid gap-1.5 list-decimal pl-5 max-w-sm">
        <li>Open WhatsApp on your phone.</li>
        <li>Tap <b>⋮</b> or <b>Settings</b>, then <b>Linked devices</b>.</li>
        <li>Tap <b>Link a device</b> and point your phone at this code.</li>
        <li className="text-ink-soft list-none -ml-5 mt-1">The code refreshes by itself. Keep this page open until it says Connected.</li>
      </ol>
    </div>
  );
  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" className="btn btn-sm bg-[#1FAF5A] text-white hover:bg-[#178a47]" disabled={busy || s.state === "starting"}
        onClick={async () => { setBusy(true); setS(await connect()); setBusy(false); }}>
        {s.state === "starting" ? "Opening WhatsApp…" : s.state === "sleeping" ? "Wake up WhatsApp" : `Connect ${label}`}
      </button>
      {s.state === "failed" && <span className="text-sm text-anaar">That didn&apos;t work. Try connecting again.</span>}
      {s.state === "sleeping" && <span className="text-sm text-ink-soft">Still linked. It wakes up by itself when sending.</span>}
    </div>
  );
}
