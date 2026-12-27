"use client";
import { useActionState, useEffect, useState } from "react";
import { createCampaign, previewAudience, type Msg } from "@/app/actions/wa";

const GROUPS: [string, string][] = [["all", "All customers"], ["paid", "Customers who have paid"], ["unpaid", "Started a card but haven't paid"], ["new30", "Signed up in the last 30 days"], ["custom", "My own list of numbers"]];

export function CampaignForm() {
  const [state, run, pending] = useActionState<Msg, FormData>(createCampaign, undefined);
  const [aud, setAud] = useState("all");
  const [custom, setCustom] = useState("");
  const [body, setBody] = useState("Assalam o Alaikum {name}! Shaadi season is here. Noor-e-Rasm has new animated cards and Dawatnamas, and you can try any design free before you pay: https://noorerasm.com/designs");
  const [count, setCount] = useState<{ total: number; opted: number } | null>(null);
  useEffect(() => { const t = setTimeout(() => previewAudience(aud, custom).then(setCount), 300); return () => clearTimeout(t); }, [aud, custom]);
  return (
    <form action={run} className="grid gap-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="field"><span>Name (for you)</span><input className="input" name="name" placeholder="Eid offer, January" /></label>
        <label className="field"><span>Send to</span><select className="input" name="audience" value={aud} onChange={e => setAud(e.target.value)}>{GROUPS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      </div>
      {aud === "custom" && <label className="field"><span>Names and numbers, one per line</span><textarea className="input font-mono text-sm" rows={4} name="custom" value={custom} onChange={e => setCustom(e.target.value)} placeholder={"Ayesha, 03001234567\n03211234567"} /></label>}
      <label className="field"><span>Message</span><textarea className="input text-sm" rows={4} name="body" value={body} onChange={e => setBody(e.target.value)} /></label>
      <p className="text-xs text-ink-soft -mt-1">{"{name}"} becomes their first name. &ldquo;Reply STOP to stop these messages&rdquo; is added at the end, and anyone who replies STOP is never messaged again.</p>
      <div className="rounded-xl bg-[#F7F2E8] p-3 text-sm whitespace-pre-wrap">{body.replaceAll("{name}", "Ayesha")}{"\n\n"}Reply STOP to stop these messages.</div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn btn-primary btn-sm" disabled={pending || !count?.total}>{pending ? "Queuing…" : `Send to ${count?.total ?? "…"} ${count?.total === 1 ? "person" : "people"}`}</button>
        {count && count.opted > 0 && <span className="text-sm text-ink-soft">{count.opted} left out because they asked not to be messaged</span>}
        {state?.ok && <span className="text-sm text-emerald-700" role="status">{state.ok}</span>}
        {state?.error && <span className="text-sm text-anaar" role="alert">{state.error}</span>}
      </div>
    </form>
  );
}
