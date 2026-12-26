"use client";
import { useActionState } from "react";
import { updateSettings, type SettingsState } from "@/app/actions/admin";

const GROUPS: { title: string; hint?: string; fields: [string, string, ("text" | "textarea" | "number")?][] }[] = [
  { title: "Business", fields: [["site_name", "Business name"], ["site_tagline", "Tagline"], ["announcement", "Announcement bar (leave empty to hide)"]] },
  { title: "Contact", fields: [["whatsapp", "WhatsApp number, with country code (923001234567)"], ["support_email", "Support email"], ["instagram", "Instagram link"], ["tiktok", "TikTok link"]] },
  { title: "Add-on prices", hint: "Design prices are set on each design.", fields: [
    ["guest_plan_pkr", "Guest list (Rs)", "number"], ["guest_plan_usd", "Guest list ($)", "number"], ["setup_pkr", "Set-up by team (Rs)", "number"], ["setup_usd", "Set-up by team ($)", "number"],
    ["custom_from_pkr", "Custom design from (Rs)", "number"], ["custom_from_usd", "Custom design from ($)", "number"],
  ] },
  { title: "Bank transfer", fields: [["bank_name", "Bank"], ["bank_title", "Account title"], ["bank_account", "Account number"], ["bank_iban", "IBAN"]] },
  { title: "Mobile wallets", fields: [["jazzcash", "JazzCash number"], ["jazzcash_title", "JazzCash account title"], ["easypaisa", "Easypaisa number"], ["easypaisa_title", "Easypaisa account title"]] },
  { title: "Google", hint: "Paste the Measurement ID from Google Analytics (starts with G-) and the code from Search Console's HTML tag method.", fields: [["ga_id", "Google Analytics Measurement ID (G-XXXXXXXXXX)"], ["gsc_verify", "Search Console verification code"]] },
  { title: "Customers abroad", fields: [["intl_instructions", "Payment instructions", "textarea"]] },
];

export function SettingsForm({ s }: { s: Record<string, string> }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(updateSettings, undefined);
  return (
    <form action={action} className="grid gap-5">
      {GROUPS.map(g => (
        <section key={g.title} className="panel p-5 sm:p-6">
          <h2 className="font-semibold text-lg">{g.title}</h2>
          {g.hint && <p className="text-sm text-ink-soft">{g.hint}</p>}
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {g.fields.map(([k, l, type]) => (
              <label key={k} className={`field ${type === "textarea" ? "sm:col-span-2" : ""}`}>
                <span>{l}</span>
                {type === "textarea" ? <textarea name={k} className="input" rows={3} defaultValue={s[k]} /> : <input name={k} type={type === "number" ? "number" : "text"} min={0} className="input" defaultValue={s[k]} />}
              </label>
            ))}
          </div>
        </section>
      ))}
      <div className="flex items-center gap-4 sticky bottom-0 bg-[#F6F2EA]/90 backdrop-blur py-4">
        <button className="btn btn-primary" disabled={pending}>{pending ? "Saving" : "Save settings"}</button>
        {state?.ok && <p className="text-mehndi" aria-live="polite">Saved.</p>}
      </div>
    </form>
  );
}
