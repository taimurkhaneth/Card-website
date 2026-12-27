"use client";
import { useActionState, useState } from "react";
import type { TemplateRow } from "@/lib/types";
import { previewCoupon, submitPayment, type CheckoutState } from "@/app/actions/invitations";
import { money, waLink } from "@/lib/format";
import type { EditorInv, EditorOrder, PayInfo } from "./types";

export function CheckoutPanel({ inv, template, pay, orders }: { inv: EditorInv; template: TemplateRow; pay: PayInfo; orders: EditorOrder[] }) {
  const [state, action, pending] = useActionState<CheckoutState, FormData>(submitPayment, undefined);
  const [plan, setPlan] = useState<"basic" | "guests">(inv.plan === "none" ? "guests" : "guests");
  const [setup, setSetup] = useState(false);
  const [cur, setCur] = useState<"PKR" | "USD">("PKR");
  const [method, setMethod] = useState(cur === "USD" ? "intl" : "bank");
  const pendingOrder = orders.find(o => o.status === "pending");
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<{ code: string; off: number; label: string } | null>(null);
  const [codeMsg, setCodeMsg] = useState("");
  const tryCode = async () => {
    setCodeMsg("");
    const r = await previewCoupon(code, template.id, cur);
    if (r.error) { setApplied(null); setCodeMsg(r.error); } else setApplied({ code: code.trim().toUpperCase(), off: r.off ?? 0, label: r.label ?? "Discount" });
  };

  const P = cur === "USD" ? { design: template.priceUsd, guests: pay.guest_plan_usd, setup: pay.setup_usd } : { design: template.pricePkr, guests: pay.guest_plan_pkr, setup: pay.setup_pkr };
  const lines: [string, number][] = [];
  const saleOff = pay.sale ? (cur === "USD" ? pay.sale.usd : pay.sale.pkr) : 0;
  if (inv.plan === "none") {
    lines.push([`${template.name} invitation`, P.design]);
    if (applied) lines.push([`Code ${applied.code} (${applied.label})`, -applied.off]);
    else if (saleOff) lines.push([`Sale (${pay.sale!.code})`, -saleOff]);
    if (plan === "guests") lines.push(["Guest list", P.guests]);
  }
  else if (inv.plan === "basic" && plan === "guests") lines.push(["Upgrade to guest list", P.guests]);
  if (setup) lines.push(["Set up by our team", P.setup]);
  const total = lines.reduce((a, [, v]) => a + v, 0);
  const canBuy = inv.plan !== "guests" || setup;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {orders.length > 0 && (
        <section className="panel p-5 sm:p-6">
          <h2 className="font-semibold text-lg mb-3">Your payments</h2>
          <ul className="divide-y divide-[#F3E6E0]">
            {orders.map(o => (
              <li key={o.ref} className="py-3 flex flex-wrap justify-between gap-2 text-[15px]">
                <div>
                  <p className="font-medium">{o.ref}, {money(o.amount, o.currency)}</p>
                  <p className="text-sm text-ink-soft">{new Date(o.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}{o.admin_note ? `. ${o.admin_note}` : ""}</p>
                </div>
                <span className={`text-sm font-semibold ${o.status === "approved" ? "text-mehndi" : o.status === "rejected" ? "text-anaar" : "text-[#7A5A1E]"}`}>
                  {o.status === "approved" ? "Confirmed" : o.status === "rejected" ? "Not found, message us" : "Being checked"}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {state?.ref ? (
        <section className="panel p-8 text-center">
          <p className="font-display text-3xl">Payment sent for checking</p>
          <p className="text-ink-soft mt-3 max-w-[48ch] mx-auto">Your reference is <strong className="text-kohl">{state.ref}</strong>. We check every payment by hand, and your card goes live as soon as it is confirmed.</p>
          <a className="btn btn-sm bg-[#1FAF5A] text-white mt-5" target="_blank" rel="noreferrer" href={waLink(pay.whatsapp, `Hi, I have paid for my invitation. Reference ${state.ref}`)}>Let us know on WhatsApp</a>
        </section>
      ) : inv.plan === "guests" && !canBuy && !pendingOrder ? (
        <section className="panel p-6">
          <p className="font-semibold">Your card has every feature.</p>
          <p className="text-ink-soft mt-1">Need help setting it up? Tick the set-up option below and our team will fill it in for you.</p>
          <label className="flex items-center gap-3 mt-4"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={setup} onChange={e => setSetup(e.target.checked)} /> Set up by our team ({money(P.setup, cur)})</label>
        </section>
      ) : pendingOrder && !setup ? (
        <section className="panel p-6">
          <p className="font-semibold">We are checking your payment {pendingOrder.ref}.</p>
          <p className="text-ink-soft mt-1">The card goes live as soon as it is confirmed. You can keep editing in the meantime.</p>
        </section>
      ) : (
        <form action={action} className="grid grid-cols-[minmax(0,1fr)] gap-6">
          <input type="hidden" name="id" value={inv.id} />
          <input type="hidden" name="plan" value={plan} />
          <input type="hidden" name="currency" value={cur} />
          <input type="hidden" name="method" value={method} />
          {setup && <input type="hidden" name="setup" value="on" />}

          <section className="panel p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="font-semibold text-lg">{inv.plan === "none" ? "Choose your plan" : "Upgrade"}</h2>
              <div className="inline-flex p-1 rounded-full bg-[#F6EBE6]">
                {(["PKR", "USD"] as const).map(c => (
                  <button key={c} type="button" onClick={() => { setCur(c); setMethod(c === "USD" ? "intl" : "bank"); }} className={`px-4 py-1.5 rounded-full text-sm ${cur === c ? "bg-white shadow-sm font-semibold" : "text-ink-soft"}`}>{c === "PKR" ? "Paying in Pakistan" : "Paying from abroad"}</button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {inv.plan === "none" && (
                <PlanOption checked={plan === "basic"} onSelect={() => setPlan("basic")} title="Invitation" price={money(P.design, cur)} desc="The full card, a link per function and RSVP." />
              )}
              {inv.plan !== "guests" && (
                <PlanOption checked={plan === "guests"} onSelect={() => setPlan("guests")} title={inv.plan === "none" ? "Invitation + Guest list" : "Guest list upgrade"}
                  price={money(inv.plan === "none" ? P.design + P.guests : P.guests, cur)} desc="Personal links, seats per family and live headcount." />
              )}
            </div>
            <label className="flex items-center gap-3 mt-4 text-[15px]"><input type="checkbox" className="w-4 h-4 accent-anaar" checked={setup} onChange={e => setSetup(e.target.checked)} /> Set up by our team on WhatsApp (+{money(P.setup, cur)})</label>
          </section>

          <section className="panel p-5 sm:p-6">
            <h2 className="font-semibold text-lg mb-4">Pay {money(total, cur)}</h2>
            {inv.plan === "none" && (
              <div className="mb-5">
                <div className="flex gap-2 max-w-sm">
                  <input value={code} onChange={e => setCode(e.target.value)} name="coupon" placeholder="Discount code" aria-label="Discount code" className="input uppercase" />
                  <button type="button" onClick={tryCode} disabled={!code.trim()} className="btn btn-ghost btn-sm shrink-0">Apply</button>
                </div>
                {codeMsg && <p className="text-sm text-anaar mt-1.5" role="alert">{codeMsg}</p>}
                {applied && <p className="text-sm text-emerald-700 mt-1.5" role="status">{applied.label}: {money(applied.off, cur)} off the design.</p>}
              </div>
            )}
            {cur === "PKR" ? (
              <>
                <div className="grid sm:grid-cols-3 gap-2 mb-4" role="radiogroup" aria-label="Payment method">
                  {[["bank", "Bank transfer"], ["jazzcash", "JazzCash"], ["easypaisa", "Easypaisa"]].map(([k, l]) => (
                    <button key={k} type="button" role="radio" aria-checked={method === k} onClick={() => setMethod(k)}
                      className={`rounded-xl px-4 py-3 text-[15px] ring-1 text-left ${method === k ? "ring-2 ring-anaar bg-[#FBF2EE] font-semibold" : "ring-[#E6D0C9]"}`}>{l}</button>
                  ))}
                </div>
                <dl className="rounded-xl bg-[#F9F0EC] p-4 grid gap-1.5 text-[15px] mb-5">
                  {method === "bank" && <>
                    <Row k="Bank" v={pay.bank_name} /><Row k="Account title" v={pay.bank_title} /><Row k="Account number" v={pay.bank_account} copy /><Row k="IBAN" v={pay.bank_iban} copy />
                  </>}
                  {method === "jazzcash" && <><Row k="JazzCash number" v={pay.jazzcash} copy /><Row k="Account title" v={pay.jazzcash_title} /></>}
                  {method === "easypaisa" && <><Row k="Easypaisa number" v={pay.easypaisa} copy /><Row k="Account title" v={pay.easypaisa_title} /></>}
                  <Row k="Amount" v={money(total, cur)} />
                </dl>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="field"><span>Name on the account you paid from</span><input name="payer" className="input" /></label>
                  <label className="field"><span>Transaction ID</span><input name="txn" className="input" placeholder="e.g. 0123456789" /></label>
                </div>
                <label className="field mt-4"><span>Receipt screenshot (optional if you entered the ID)</span><input type="file" name="receipt" accept="image/png,image/jpeg,image/webp,application/pdf" className="input !p-2" /></label>
              </>
            ) : (
              <>
                <p className="text-[15px] leading-relaxed bg-[#F9F0EC] rounded-xl p-4">{pay.intl_instructions}</p>
                <label className="field mt-4"><span>Your name</span><input name="payer" className="input" /></label>
                <label className="field mt-4"><span>Payment reference, if you have already paid (optional)</span><input name="txn" className="input" /></label>
              </>
            )}
            {state?.error && <p className="text-anaar mt-4" role="alert">{state.error}</p>}
            <button className="btn btn-primary mt-5 w-full sm:w-auto" disabled={pending || total === 0}>
              {pending ? "Sending" : cur === "PKR" ? "I have paid, activate my card" : "Request a payment link"}
            </button>
          </section>
        </form>
      )}
    </div>
  );
}

function PlanOption({ checked, onSelect, title, price, desc }: { checked: boolean; onSelect: () => void; title: string; price: string; desc: string }) {
  return (
    <button type="button" role="radio" aria-checked={checked} onClick={onSelect}
      className={`text-left rounded-2xl p-4 ring-1 transition ${checked ? "ring-2 ring-anaar bg-[#FBF2EE]" : "ring-[#E6D0C9] hover:ring-kohl"}`}>
      <p className="font-semibold">{title}</p>
      <p className="text-xl font-semibold mt-1">{price}</p>
      <p className="text-sm text-ink-soft mt-1">{desc}</p>
    </button>
  );
}

function Row({ k, v, copy }: { k: string; v: string; copy?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink-soft">{k}</dt>
      <dd className="font-medium text-right">
        {v}
        {copy && <button type="button" className="ml-2 text-xs text-anaar" onClick={() => navigator.clipboard.writeText(v.replace(/\s/g, "")).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); })}>{done ? "Copied" : "Copy"}</button>}
      </dd>
    </div>
  );
}
