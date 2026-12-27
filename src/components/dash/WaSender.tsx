"use client";
import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { WaConnect } from "@/components/wa/WaConnect";
import { myWaConnect, myWaDisconnect, myWaStatus, sendInvites, sendProgress, stopSending } from "@/app/actions/wa";

type P = { queued: number; sending: number; sent: number; failed: number; note: string | null };

/** Sends every guest their own card on WhatsApp, from the customer's number or from ours. */
export function WaSender({ invId, wording, setWording, companyAllowed, withPhone, live }: { invId: string; wording: string; setWording: (s: string) => void; companyAllowed: boolean; withPhone: number; live: boolean }) {
  const [from, setFrom] = useState<"mine" | "company">("mine");
  const [who, setWho] = useState<"new" | "all" | "noreply">("new");
  const [msg, setMsg] = useState<{ ok?: string; error?: string }>({});
  const [prog, setProg] = useState<P | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  useEffect(() => { sendProgress(invId).then(setProg); }, [invId]);
  const active = !!prog && prog.queued + prog.sending > 0;
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => sendProgress(invId).then(p => { setProg(p); if (p.queued + p.sending === 0) router.refresh(); }), 5000);
    return () => clearInterval(t);
  }, [active, invId, router]);

  return (
    <section className="panel p-5 sm:p-6">
      <h2 className="font-semibold text-lg">Send the cards on WhatsApp</h2>
      <p className="text-sm text-ink-soft mb-4">Each guest gets a message with their own personal link. {withPhone} {withPhone === 1 ? "guest has" : "guests have"} a phone number.</p>
      {!live && <p className="text-sm text-[#7A5A1E] mb-4">Your card needs to be live first. Activate it, and then come back here.</p>}
      <div className="grid sm:grid-cols-2 gap-2 mb-4" role="radiogroup" aria-label="Send from">
        {([["mine", "From my WhatsApp", "Guests see your number, like any message from you."], ["company", "From Noor-e-Rasm's WhatsApp", "We send it for you from our business number."]] as const).map(([k, t, d]) => (
          <button key={k} type="button" role="radio" aria-checked={from === k} disabled={k === "company" && !companyAllowed} onClick={() => setFrom(k)}
            className={`text-left rounded-xl p-4 ring-1 transition disabled:opacity-50 ${from === k ? "ring-2 ring-kohl bg-white" : "ring-[#E2D8C2] hover:ring-kohl/50"}`}>
            <p className="font-semibold text-[15px]">{t}</p><p className="text-sm text-ink-soft mt-0.5">{d}</p>
          </button>
        ))}
      </div>
      {from === "mine" && <div className="rounded-xl bg-[#F7F2E8] p-4 mb-4"><WaConnect status={myWaStatus} connect={myWaConnect} disconnect={myWaDisconnect} /></div>}
      <label className="field"><span>Message</span><textarea className="input text-sm" rows={3} value={wording} onChange={e => setWording(e.target.value)} /></label>
      <p className="text-xs text-ink-soft mt-1">{"{name}"} becomes the guest&apos;s name and {"{link}"} their own card.</p>
      <div className="flex flex-wrap items-center gap-2 mt-4 text-sm">
        <span className="text-ink-soft">Send to</span>
        <select value={who} onChange={e => setWho(e.target.value as typeof who)} className="input !w-auto max-w-full min-w-0 !py-1.5 text-sm">
          <option value="new">Guests not sent yet</option><option value="noreply">Guests who haven&apos;t replied (reminder)</option><option value="all">Everyone again</option>
        </select>
        <button type="button" className="btn btn-primary btn-sm" disabled={pending || !live || active}
          onClick={() => start(async () => { const r = await sendInvites(invId, { from, wording, who }); setMsg(r); setProg(await sendProgress(invId)); })}>Send</button>
        {active && <button type="button" className="btn btn-ghost btn-sm" onClick={async () => { await stopSending(invId); setProg(await sendProgress(invId)); }}>Stop</button>}
      </div>
      {msg.error && <p className="text-sm text-anaar mt-3" role="alert">{msg.error}</p>}
      {msg.ok && !active && prog?.sent === 0 && <p className="text-sm text-emerald-700 mt-3" role="status">{msg.ok}</p>}
      {prog && prog.queued + prog.sending + prog.sent + prog.failed > 0 && (
        <div className="mt-4" aria-live="polite">
          <div className="h-2 rounded-full bg-[#EDE5D6] overflow-hidden flex">
            <div className="bg-emerald-500" style={{ width: `${(prog.sent / (prog.queued + prog.sending + prog.sent + prog.failed)) * 100}%` }} />
            <div className="bg-anaar" style={{ width: `${(prog.failed / (prog.queued + prog.sending + prog.sent + prog.failed)) * 100}%` }} />
          </div>
          <p className="text-sm text-ink-soft mt-2">{prog.sent} sent · {prog.queued + prog.sending} waiting · {prog.failed} not delivered{prog.note && active ? ` · ${prog.note}` : ""}</p>
        </div>
      )}
    </section>
  );
}
