import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

/** The round WhatsApp button that stays in the corner of every public page. */
export function WhatsAppButton() {
  const n = getSettings().whatsapp;
  if (!n) return null;
  return (
    <a href={waLink(n, "Assalam o alaikum, I'd like to ask about an invitation from Noor-e-Rasm.")} target="_blank" rel="noreferrer"
      data-track="WhatsApp button" aria-label="Chat with us on WhatsApp"
      className="wa-fab fixed z-[60] right-4 bottom-4 sm:right-6 sm:bottom-6 grid place-items-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(18,140,70,.65)] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden fill="currentColor"><path d="M16.04 3C9 3 3.3 8.68 3.3 15.7c0 2.24.6 4.43 1.72 6.36L3.2 29l7.13-1.86a12.8 12.8 0 0 0 5.7 1.33h.01c7.03 0 12.74-5.7 12.74-12.72C28.78 8.7 23.07 3 16.04 3Zm0 23.3h-.01c-1.9 0-3.77-.5-5.4-1.47l-.39-.23-4.23 1.1 1.13-4.12-.25-.42a10.5 10.5 0 0 1-1.62-5.6c0-5.83 4.75-10.58 10.6-10.58 2.83 0 5.48 1.1 7.48 3.1a10.5 10.5 0 0 1 3.1 7.48c0 5.84-4.75 10.6-10.6 10.6Zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.2 2 .12.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/></svg>
      <span className="wa-ping absolute inset-0 rounded-full ring-2 ring-[#25D366]/50" aria-hidden />
    </a>
  );
}
