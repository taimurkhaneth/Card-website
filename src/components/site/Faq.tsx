export const FAQS: { q: string; a: string }[] = [
  { q: "Do my guests need to download anything?", a: "No. The card is a web page. Guests tap the link on WhatsApp and it opens in their phone browser, on any phone." },
  { q: "Can I try a design before paying?", a: "Yes. Make an account, pick a design and fill in your real names, dates and venues. You see the finished card in your dashboard. You only pay when you want to send it." },
  { q: "How do I pay?", a: "In Pakistan you can pay by bank transfer, JazzCash or Easypaisa and upload the receipt. From abroad we send a card or Wise payment link. Payments are checked within an hour during the day, and your card goes live straight away." },
  { q: "What happens if a date or venue changes?", a: "Change it in your dashboard. Every link you have already sent shows the new details the next time it is opened. No reprinting, no second message." },
  { q: "What is the guest list plan?", a: "Each guest or family gets their own link with their name on the card. You choose which functions they are invited to and how many seats they have. You see who opened their card and who is coming, per function." },
  { q: "Can the card be in Urdu?", a: "Yes. Every card has a line for Urdu wording, and you can write all text yourself in either language." },
  { q: "How long does the card stay online?", a: "For at least a year after your last function, so guests can come back to it. Ask us if you would like it kept longer." },
  { q: "Can I get a refund?", a: "If the card does not work as described and we cannot fix it, or if you were charged twice, we refund you. We do not refund a change of mind, but you can switch to another design at no extra cost if it is the same price or lower." },
];

export function FaqList({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-[#E3D3D6] border-y border-[#E3D3D6]">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex items-start justify-between gap-6 text-lg font-medium">
            <span>{f.q}</span>
            <span aria-hidden className="mt-1 w-6 h-6 shrink-0 grid place-items-center rounded-full ring-1 ring-[#D5C6CA] transition-transform group-open:rotate-45">
              <svg viewBox="0 0 12 12" className="w-3 h-3"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" /></svg>
            </span>
          </summary>
          <p className="mt-3 text-ink-soft leading-relaxed max-w-[68ch]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
