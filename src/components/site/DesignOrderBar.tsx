"use client";
import { useEffect } from "react";
import Link from "next/link";

/** On phones: the price and the Order button stay at the bottom of the screen while people look at the design. */
export function DesignOrderBar({ slug, occ, price, was, whatsappHref }: { slug: string; occ: string; price: string; was?: string; whatsappHref?: string }) {
  useEffect(() => { document.body.classList.add("has-sticky"); return () => document.body.classList.remove("has-sticky"); }, []);
  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-[#F6F2EA]/95 backdrop-blur border-t border-[#E6DCCA] shadow-[0_-10px_30px_-20px_rgba(0,0,0,.45)] px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-2.5 max-w-[640px] mx-auto">
        <div className="min-w-0 shrink-0 leading-tight">
          <p className="font-semibold text-[17px]">{price}</p>
          {was && <s className="text-[12px] text-ink-soft">{was}</s>}
        </div>
        <Link href={`/order/${slug}?o=${occ}`} className="btn btn-primary flex-1 py-3 text-[16px]">Order this design</Link>
        {whatsappHref && <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Ask about this design on WhatsApp" className="grid place-items-center h-12 w-12 rounded-full bg-[#1FAF5A] text-white shrink-0">
          <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden><path d="M16.04 3C9 3 3.3 8.68 3.3 15.7c0 2.24.6 4.43 1.72 6.36L3.2 29l7.13-1.86a12.8 12.8 0 0 0 5.7 1.33c7.03 0 12.74-5.7 12.74-12.72C28.78 8.7 23.07 3 16.04 3Zm5.8 15.38c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.94-.84-1.58-1.88-1.77-2.2-.18-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8 3.19 1.38 3.19.92 3.76.86.58-.05 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" /></svg>
        </a>}
      </div>
    </div>
  );
}
