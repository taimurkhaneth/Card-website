"use client";
import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { placeOrder, receiptSent, type OrderPlan, type OrderState } from "@/app/actions/order";
import { DesignThumb } from "@/components/admin/DesignThumb";

export type PayAccount = { key: string; label: string; lines: [string, string][] };
type PlanOpt = { key: OrderPlan; name: string; pkr: number; usd: number; was: number; days: string; points: string[] };

const rs = (n: number, c: "PKR" | "USD") => (c === "USD" ? `$${n}` : `Rs ${n.toLocaleString("en-PK")}`);
const sid = () => { try { return sessionStorage.getItem("nr_sid") || ""; } catch { return ""; } };
const wa = (n: string, text: string) => `https://wa.me/${n.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
const track = (name: string, label?: string) => window.nrTrack?.(name, label);

export function OrderFlow({ design, plans, startPlan, occasions, occasion, accounts, intl, whatsapp, email, backHref, mode = "whatsapp", link }: {
  design: { id: string; slug: string; name: string; image: string | null; kind: string };
  plans: PlanOpt[]; startPlan: OrderPlan; occasions: { key: string; label: string }[]; occasion: string;
  accounts: PayAccount[]; intl: string; whatsapp: string; email: string; backHref?: string; mode?: "whatsapp" | "accounts"; link?: string;
}) {
  const single = plans.length === 1; // a card order: no choice to make, start at the details
  const [step, setStep] = useState<1 | 2 | 3>(single ? 2 : 1);
  const [plan, setPlan] = useState<OrderPlan>(startPlan);
  const [cur, setCur] = useState<"PKR" | "USD">("PKR");
  const [state, run, pending] = useActionState<OrderState, FormData>(placeOrder, undefined);
  const [method, setMethod] = useState(accounts[0]?.key ?? "abroad");
  const [copied, setCopied] = useState("");
  const [sent, setSent] = useState(false);
  const [s, setS] = useState("");
  const [info, setInfo] = useState<{ name: string; names: string; date: string; occasion: string }>({ name: "", names: "", date: "", occasion: "" });
  const redirected = useRef(false);
  const p = plans.find(x => x.key === plan)!;
  const price = cur === "USD" ? p.usd : p.pkr;

  useEffect(() => { setS(sid()); document.body.classList.add("has-sticky"); return () => document.body.classList.remove("has-sticky"); }, []);
  useEffect(() => { if (state?.ref) { setStep(3); window.scrollTo({ top: 0, behavior: "smooth" }); } }, [state?.ref]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);

  const ask = wa(whatsapp, `Assalam o alaikum! I'm looking at the ${design.name} on Noor-e-Rasm and have a question: `);
  const showAccounts = mode === "accounts" && accounts.length > 0;
  const amountText = state?.ref ? rs(state.amount ?? price, (state.currency as "PKR" | "USD") ?? cur) : "";
  const orderLines = state?.ref ? [
    `Order: ${state.ref}`,
    `Design: ${design.name} (${p.key === "card" ? design.kind : p.name})`,
    ...(link ? [`Link: ${link}`] : []),
    `Price: ${amountText}`,
    ...(info.name ? [`My name: ${info.name}`] : []),
    ...(info.names ? [`Names on the card: ${info.names}`] : []),
    ...(info.occasion ? [`Occasion: ${info.occasion}`] : []),
    ...(info.date ? [`Event date: ${new Date(info.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`] : []),
  ] : [];
  const orderText = ["Assalam o alaikum! I'd like to order from Noor-e-Rasm.", ...orderLines, "Please send me the payment details."].join("\n");
  const receiptText = ["Assalam o alaikum! I've paid for my Noor-e-Rasm order.", ...orderLines, "I'm sending the payment screenshot with this message."].join("\n");
  const goWhatsApp = (text: string) => { if (state?.ref) receiptSent(state.ref, s); setSent(true); return wa(whatsapp, text); };

  // WhatsApp-first: as soon as the order is saved, open WhatsApp with the order already written.
  useEffect(() => {
    if (step !== 3 || !state?.ref || showAccounts || !whatsapp || redirected.current) return;
    redirected.current = true;
    const t = setTimeout(() => { window.location.href = goWhatsApp(orderText); }, 1400);
    return () => clearTimeout(t);
  }, [step, state?.ref]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto max-w-[680px] px-4 sm:px-6 pt-6 pb-36 sm:pb-16">
      {/* The design being ordered */}
      <div className="flex items-center gap-3 mb-5">
        <DesignThumb slug={design.slug} image={design.image} className="w-12 h-[72px] rounded-lg shrink-0 bg-[#EFE8DA]" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-ink-soft">{design.kind}</p>
          <p className="font-display text-[22px] leading-tight truncate">{design.name}</p>
        </div>
        <Link href={backHref ?? `/designs/${design.slug}`} onClick={() => track("order_back", `step ${step}`)} className="text-sm underline shrink-0">Change design</Link>
      </div>

      {/* Progress */}
      <ol className={`grid ${single ? "grid-cols-2" : "grid-cols-3"} gap-2 mb-7`} aria-label="Order steps">
        {(single ? ["Your details", showAccounts ? "Pay" : "WhatsApp"] : ["Choose", "Your details", showAccounts ? "Pay" : "WhatsApp"]).map((l, i) => {
          const n = single ? i + 2 : i + 1;
          return (
            <li key={l} aria-current={step === n ? "step" : undefined} className="text-center">
              <span className={`block h-1.5 rounded-full ${step >= n ? "bg-anaar" : "bg-[#E6DCCA]"}`} />
              <span className={`block mt-1.5 text-[12.5px] ${step === n ? "font-semibold text-kohl" : "text-ink-soft"}`}>{i + 1}. {l}</span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <section aria-labelledby="s1">
          <h1 id="s1" className="font-display text-[28px] sm:text-[34px] leading-tight">How would you like to send it?</h1>
          <p className="text-ink-soft mt-1 mb-5">You can change your wording any time after ordering.</p>
          <div className="flex justify-end mb-3">
            <div className="inline-flex rounded-full bg-[#F1EADC] p-1 text-sm" role="group" aria-label="Currency">
              {(["PKR", "USD"] as const).map(c => <button key={c} type="button" onClick={() => setCur(c)} aria-pressed={cur === c} className={`px-3 py-1 rounded-full ${cur === c ? "bg-kohl text-white" : "text-ink-soft"}`}>{c === "PKR" ? "In Pakistan (Rs)" : "Abroad ($)"}</button>)}
            </div>
          </div>
          <div className="grid gap-3" role="radiogroup" aria-label="What to order">
            {plans.map(x => {
              const on = x.key === plan, pr = cur === "USD" ? x.usd : x.pkr;
              return (
                <button key={x.key} type="button" role="radio" aria-checked={on} onClick={() => { setPlan(x.key); track("plan_selected", x.key); }}
                  className={`text-left rounded-2xl p-4 sm:p-5 transition ${on ? "bg-white ring-2 ring-kohl shadow-[0_12px_30px_-18px_rgba(30,40,28,.6)]" : "bg-[#FBF8F2] ring-1 ring-[#E2D8C2] hover:ring-kohl/50"}`}>
                  <div className="flex items-start gap-3">
                    <span className={`mt-1 grid place-items-center h-5 w-5 rounded-full ring-2 shrink-0 ${on ? "ring-kohl" : "ring-[#C9BC9F]"}`}>{on && <span className="h-2.5 w-2.5 rounded-full bg-kohl" />}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="font-semibold text-[17px]">{x.name}</span>
                        <span className="text-[19px] font-semibold">{rs(pr, cur)}{cur === "PKR" && x.was > pr && <s className="ml-2 text-sm font-normal text-ink-soft">{rs(x.was, "PKR")}</s>}</span>
                      </div>
                      <p className="text-[13px] text-ink-soft">Ready in {x.days}</p>
                      <ul className="mt-2 grid gap-1 text-[14.5px]">{x.points.map(pt => <li key={pt} className="flex gap-2"><span className="text-gota" aria-hidden>✓</span>{pt}</li>)}</ul>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <Sticky>
            <button type="button" onClick={() => setStep(2)} data-ev="plan_selected" data-ev-label={plan} className="btn btn-primary w-full text-[17px] py-3.5">Continue · {rs(price, cur)}</button>
            {whatsapp && <a href={ask} target="_blank" rel="noreferrer" className="block text-center text-sm mt-2.5 underline">Have a question first? Ask us on WhatsApp</a>}
          </Sticky>
        </section>
      )}

      {step === 2 && (
        <form action={run} aria-labelledby="s2" onSubmit={e => { const f = new FormData(e.currentTarget); setInfo({ name: String(f.get("name") || ""), names: String(f.get("names_on_card") || ""), date: String(f.get("event_date") || ""), occasion: String(f.get("occasion") || "") }); }}>
          <h1 id="s2" className="font-display text-[28px] sm:text-[34px] leading-tight">Your details</h1>
          {single && <p className="mt-2 text-[17px]"><b>{p.name}</b> · {rs(price, cur)}{cur === "PKR" && p.was > price && <s className="ml-2 text-sm text-ink-soft">{rs(p.was, "PKR")}</s>} <span className="text-ink-soft text-[14px]">· ready in {p.days}</span></p>}
          <p className="text-ink-soft mt-1 mb-5">So we know whose card it is and where to send it. We only use your number for this order.</p>
          <input type="hidden" name="template" value={design.id} /><input type="hidden" name="plan" value={plan} /><input type="hidden" name="currency" value={cur} /><input type="hidden" name="sid" value={s} />
          <div className="grid gap-4">
            <label className="field"><span>Your name</span><input className="input text-[16px]" name="name" autoComplete="name" required minLength={2} /></label>
            <label className="field"><span>Your WhatsApp number</span><input className="input text-[16px]" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" required /></label>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-4">
              <label className="field"><span>Occasion</span><select className="input text-[16px]" name="occasion" defaultValue={occasions.find(o => o.key === occasion)?.label ?? ""}><option value="">Choose…</option>{occasions.map(o => <option key={o.key}>{o.label}</option>)}</select></label>
              <label className="field"><span>Event date (if you know it)</span><input className="input text-[16px]" name="event_date" type="date" /></label>
            </div>
            <label className="field"><span>Names on the card (optional)</span><input className="input text-[16px]" name="names_on_card" placeholder="e.g. Ali & Mahnoor" /></label>
            <label className="field"><span>Anything we should know? (optional)</span><textarea className="input text-[16px]" name="notes" rows={2} placeholder="Functions, venue, language…" /></label>
          </div>
          {state?.error && <p className="text-anaar mt-4" role="alert">{state.error}</p>}
          <Sticky>
            <button disabled={pending} className="btn btn-primary w-full text-[17px] py-3.5">{pending ? "Saving…" : showAccounts ? "Continue to payment" : "Send my order on WhatsApp"}</button>
            {!single && <button type="button" onClick={() => setStep(1)} className="block mx-auto text-sm mt-2.5 underline">Back</button>}
            {single && whatsapp && <a href={ask} target="_blank" rel="noreferrer" className="block text-center text-sm mt-2.5 underline">Have a question first? Ask us on WhatsApp</a>}
          </Sticky>
        </form>
      )}

      {step === 3 && state?.ref && !showAccounts && (
        <section aria-labelledby="s3w">
          <h1 id="s3w" className="font-display text-[28px] sm:text-[34px] leading-tight">Almost done!</h1>
          <p className="text-ink-soft mt-1">Your order number is <b className="text-kohl tracking-wide">{state.ref}</b>. {whatsapp ? "We're opening WhatsApp with your order written for you. Just press Send, and we'll reply with the payment details." : "Email us your order and we'll reply with the payment details."}</p>
          <div className="panel p-4 sm:p-5 mt-5">
            <p className="text-[13px] text-ink-soft mb-2">Your message</p>
            <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed">{orderText}</p>
          </div>
          <div className="panel p-4 sm:p-5 mt-4">
            <h2 className="font-semibold mb-3">What happens next</h2>
            <ol className="grid gap-3 text-[15px]">
              {["We reply on WhatsApp with the payment details.", "You pay by JazzCash, Easypaisa or bank and send the screenshot.", "We send you a preview link to check the names and details.", "Your card goes live with its own link, ready to share."].map((x, i) => (
                <li key={x} className="flex gap-3"><span className="grid place-items-center h-6 w-6 rounded-full bg-[#F1EADC] text-[13px] font-semibold shrink-0">{i + 1}</span>{x}</li>
              ))}
            </ol>
          </div>
          <Sticky>
            {whatsapp ? (
              <a href={wa(whatsapp, orderText)} onClick={() => { receiptSent(state.ref!, s); setSent(true); }} className="btn w-full text-[17px] py-3.5 bg-[#1FAF5A] text-white hover:bg-[#178a47]">
                <WaIcon /> Continue on WhatsApp
              </a>
            ) : <a href={`mailto:${email}?subject=${encodeURIComponent(`Order ${state.ref}`)}&body=${encodeURIComponent(orderText)}`} className="btn btn-primary w-full text-[17px] py-3.5">Email us your order</a>}
            <p className="text-center text-[13px] text-ink-soft mt-2.5">{sent ? "WhatsApp didn't open? Tap the button above." : "Opening WhatsApp…"}</p>
          </Sticky>
        </section>
      )}

      {step === 3 && state?.ref && showAccounts && (
        <section aria-labelledby="s3">
          <h1 id="s3" className="font-display text-[28px] sm:text-[34px] leading-tight">Pay {amountText}</h1>
          <p className="text-ink-soft mt-1">Your order number is <b className="text-kohl tracking-wide">{state.ref}</b>. Pay any way below, then send us the screenshot on WhatsApp.</p>

          <div className="flex flex-wrap gap-2 mt-5" role="tablist" aria-label="How to pay">
            {[...accounts.map(a => [a.key, a.label] as const), ["abroad", "From abroad"] as const].map(([k, l]) => (
              <button key={k} type="button" role="tab" aria-selected={method === k} onClick={() => setMethod(k)} className={`px-4 py-2 rounded-full text-[14.5px] ${method === k ? "bg-kohl text-white" : "bg-[#F1EADC] text-kohl"}`}>{l}</button>
            ))}
          </div>
          <div className="panel p-4 sm:p-5 mt-3">
            {method === "abroad" ? <p className="text-[15px]">{intl}</p> : (
              <dl className="grid gap-2.5">
                {accounts.find(a => a.key === method)!.lines.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-3">
                    <div className="min-w-0"><dt className="text-[12.5px] text-ink-soft">{k}</dt><dd className="font-semibold text-[16px] break-all">{v}</dd></div>
                    <button type="button" className="btn btn-ghost btn-sm shrink-0" onClick={() => { navigator.clipboard?.writeText(k === "Account title" ? v : v.replace(/\s/g, "")); setCopied(k); track("copy_account", method); setTimeout(() => setCopied(""), 1500); }}>{copied === k ? "Copied" : "Copy"}</button>
                  </div>
                ))}
                <p className="text-[13px] text-ink-soft mt-1">Tip: write {state.ref} in the payment note, so we match it quickly.</p>
              </dl>
            )}
          </div>

          <div className="panel p-4 sm:p-5 mt-4">
            <h2 className="font-semibold mb-3">What happens next</h2>
            <ol className="grid gap-3 text-[15px]">
              {["You send the payment screenshot on WhatsApp.", "We check the payment and reply to confirm.", "We send you a preview link to check the names and details.", "Your card goes live with its own link, ready to share."].map((x, i) => (
                <li key={x} className="flex gap-3"><span className="grid place-items-center h-6 w-6 rounded-full bg-[#F1EADC] text-[13px] font-semibold shrink-0">{i + 1}</span>{x}</li>
              ))}
            </ol>
          </div>

          <Sticky>
            {whatsapp ? <>
              <a href={wa(whatsapp, receiptText)} target="_blank" rel="noreferrer" onClick={() => { receiptSent(state.ref!, s); setSent(true); }} className="btn w-full text-[17px] py-3.5 bg-[#1FAF5A] text-white hover:bg-[#178a47]">
                <WaIcon /> I&apos;ve paid, send receipt on WhatsApp
              </a>
              <a href={wa(whatsapp, orderText)} target="_blank" rel="noreferrer" onClick={() => { receiptSent(state.ref!, s); setSent(true); }} className="block text-center text-sm mt-2.5 underline">Not ready to pay? Continue on WhatsApp</a>
            </> : <a href={`mailto:${email}?subject=${encodeURIComponent(`Payment for ${state.ref}`)}&body=${encodeURIComponent(receiptText)}`} className="btn btn-primary w-full text-[17px] py-3.5">Email us the receipt</a>}
            {sent && <p className="text-center text-sm text-emerald-700 mt-2" role="status">Thank you! We&apos;ll reply on WhatsApp. Your order number: {state.ref}</p>}
          </Sticky>
        </section>
      )}
    </div>
  );
}

function WaIcon() {
  return <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden><path d="M16.04 3C9 3 3.3 8.68 3.3 15.7c0 2.24.6 4.43 1.72 6.36L3.2 29l7.13-1.86a12.8 12.8 0 0 0 5.7 1.33c7.03 0 12.74-5.7 12.74-12.72C28.78 8.7 23.07 3 16.04 3Z" /></svg>;
}

/** On phones the main button stays at the bottom of the screen; on larger screens it sits under the form. */
function Sticky({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed sm:static inset-x-0 bottom-0 z-40 sm:z-auto bg-[#F6F2EA]/95 sm:bg-transparent backdrop-blur sm:backdrop-blur-none px-4 sm:px-0 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:pb-0 sm:mt-7 border-t border-[#E6DCCA] sm:border-0 shadow-[0_-10px_30px_-20px_rgba(0,0,0,.4)] sm:shadow-none">
      {children}
    </div>
  );
}
