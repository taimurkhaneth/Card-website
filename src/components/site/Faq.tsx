export const FAQS: { q: string; a: string }[] = [
  { q: "Do my guests need to download anything?", a: "No. Your invitation is a web page. Guests tap the link and it opens in the browser on any phone or computer." },
  { q: "Can I try a design before paying?", a: "Yes. Create a free account, pick a design and fill in your real names, dates and venues. You see the finished invitation in your dashboard and only pay when you want to share it." },
  { q: "Which occasions can I use it for?", a: "Weddings and every wedding function, birthdays, Eid and other religious gatherings, baby showers, anniversaries and corporate events. Every design works for any occasion; you choose the occasion when you start." },
  { q: "What happens if a date or venue changes?", a: "Change it in your dashboard. Every link you have already sent shows the new details the next time it is opened. Nothing needs to be resent." },
  { q: "How do guest links work?", a: "With the guest list plan, each guest or family gets their own link with their name on the invitation. You choose which functions they see and how many seats they have, and you can see who opened it and who replied." },
  { q: "Can the invitation be in Urdu?", a: "Yes. There is a line for Urdu wording set in proper Nastaliq, and you can write any text on the invitation in the language you prefer." },
  { q: "How do I pay?", a: "In Pakistan by bank transfer, JazzCash or Easypaisa: you send the payment and enter the transaction ID or upload the receipt. From abroad, request a payment link from your dashboard. We check every payment by hand and the invitation goes live once it is confirmed." },
  { q: "How long does my invitation stay online?", a: "There is no expiry date on invitations today. If you want yours taken down or kept for a specific time, message us." },
];

export function FaqList({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[#E6D0C9] border-y border-[#E6D0C9]">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex items-start justify-between gap-6 text-lg font-medium">
            <span>{f.q}</span>
            <span aria-hidden className="mt-1 w-6 h-6 shrink-0 grid place-items-center rounded-full ring-1 ring-[#D8BFB6] transition-transform group-open:rotate-45">
              <svg viewBox="0 0 12 12" className="w-3 h-3"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" /></svg>
            </span>
          </summary>
          <p className="mt-3 text-ink-soft leading-relaxed max-w-[68ch]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
