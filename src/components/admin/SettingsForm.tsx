"use client";
import { Help } from "./Help";
import { useActionState } from "react";
import { updateSettings, type SettingsState } from "@/app/actions/admin";

const GROUPS: { title: string; hint?: string; fields: [string, string, ("text" | "textarea" | "number" | "paymode")?][] }[] = [
  { title: "Business", fields: [["site_name", "Business name"], ["site_tagline", "Tagline"], ["announcement", "Announcement bar (leave empty to hide)"]] },
  { title: "Contact", fields: [["whatsapp", "WhatsApp number, with country code (923001234567)"], ["support_email", "Support email"], ["instagram", "Instagram link"], ["tiktok", "TikTok link"]] },
  { title: "Add-on prices", hint: "Design prices are set on each design.", fields: [
    ["guest_plan_pkr", "Guest list (Rs)", "number"], ["guest_plan_usd", "Guest list ($)", "number"], ["setup_pkr", "Set-up by team (Rs)", "number"], ["setup_usd", "Set-up by team ($)", "number"],
    ["custom_from_pkr", "Custom design from (Rs)", "number"], ["custom_from_usd", "Custom design from ($)", "number"],
  ] },
  { title: "How customers pay", fields: [["order_pay_mode", "After a customer fills in their details", "paymode"]] },
  { title: "Bank transfer", fields: [["bank_name", "Bank"], ["bank_title", "Account title"], ["bank_account", "Account number"], ["bank_iban", "IBAN"]] },
  { title: "Mobile wallets", fields: [["jazzcash", "JazzCash number"], ["jazzcash_title", "JazzCash account title"], ["easypaisa", "Easypaisa number"], ["easypaisa_title", "Easypaisa account title"]] },
  { title: "Google", hint: "Paste the Google tag ID from Google Analytics (starts with GTM- or G-) and the code from Search Console's HTML tag method.", fields: [["ga_id", "Google tag ID (GTM-… or G-…)"], ["gsc_verify", "Search Console verification code"], ["fb_pixel_id", "Meta Pixel ID (numbers only, from Meta Events Manager)"]] },
  { title: "Customers abroad", fields: [["intl_instructions", "Payment instructions", "textarea"]] },
];

const HELP: Record<string, string> = {
  Business: "Your business name shows in the header, emails and browser tab. The announcement bar is a thin strip at the top of every page, good for offers like 'Eid sale: 20% off'. Leave it empty to hide it.",
  Contact: "Write the WhatsApp number with the country code and no + or spaces, like 923001234567. It turns on the green chat button on every page and the WhatsApp links in the footer.",
  "Add-on prices": "Extra services added at checkout. Each design's own price is set on the design, or in Prices and offers.",
  "How customers pay": "WhatsApp first: after the order form, the customer's WhatsApp opens with your number and their order already written (order number, design, price, names). You reply with your account details. Show details on page: they see your bank, JazzCash and Easypaisa details with Copy buttons and send the receipt on WhatsApp. They can still choose to just chat instead.",
  "Bank transfer": "Shown to customers at checkout when they choose bank transfer. Double-check the account number and IBAN.",
  "Mobile wallets": "JazzCash and Easypaisa numbers and account titles customers send money to.",
  Google: "Connects Google Analytics (visitor numbers) and Search Console (how you appear in Google search); these are already filled in. Paste your Meta Pixel ID to tell Meta which ad visitors opened a design, pressed Order, left their details or sent a receipt, so Meta shows your ads to people who buy.",
  "Customers abroad": "What customers outside Pakistan see at checkout, for example how to pay by Wise or card.",
};

export function SettingsForm({ s }: { s: Record<string, string> }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(updateSettings, undefined);
  return (
    <form action={action} className="grid xl:grid-cols-2 gap-5 items-start">
      {GROUPS.map(g => (
        <section key={g.title} className="panel p-5 sm:p-6">
          <h2 className="font-semibold text-lg flex items-center gap-2">{g.title}{HELP[g.title] && <Help label={`About ${g.title}`}>{HELP[g.title]}</Help>}</h2>
          {g.hint && <p className="text-sm text-ink-soft">{g.hint}</p>}
          <div className="grid sm:grid-cols-2 gap-4 mt-4">
            {g.fields.map(([k, l, type]) => (
              <label key={k} className={`field ${type === "paymode" ? (
                  <select name={k} className="input" defaultValue={s[k] || "whatsapp"}>
                    <option value="whatsapp">Send them to my WhatsApp with their order (I share payment details in the chat)</option>
                    <option value="accounts">Show my bank and wallet details on the page so they can pay first</option>
                  </select>
                ) : type === "textarea" ? "sm:col-span-2" : ""}`}>
                <span>{l}</span>
                {type === "paymode" ? (
                  <select name={k} className="input" defaultValue={s[k] || "whatsapp"}>
                    <option value="whatsapp">Send them to my WhatsApp with their order (I share payment details in the chat)</option>
                    <option value="accounts">Show my bank and wallet details on the page so they can pay first</option>
                  </select>
                ) : type === "textarea" ? <textarea name={k} className="input" rows={3} defaultValue={s[k]} /> : <input name={k} type={type === "number" ? "number" : "text"} min={0} className="input" defaultValue={s[k]} />}
              </label>
            ))}
          </div>
        </section>
      ))}
      <div className="xl:col-span-2 flex items-center gap-4 sticky bottom-0 bg-[#F6F2EA]/90 backdrop-blur py-4 z-10">
        <button className="btn btn-primary" disabled={pending}>{pending ? "Saving" : "Save settings"}</button>
        {state?.ok && <p className="text-mehndi" aria-live="polite">Saved.</p>}
      </div>
    </form>
  );
}
