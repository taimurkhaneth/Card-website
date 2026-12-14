"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clock, type VideoDesign } from "@/lib/videos";

/** Arch card for a video invitation. A short silent loop plays while the card is on screen. */
export function VideoCard({ v, compact }: { v: VideoDesign; compact?: boolean }) {
  const box = useRef<HTMLAnchorElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article className="relative bg-[#FBF8F2] border-2 border-[#E2D8C2] rounded-t-[90px] sm:rounded-t-[130px] rounded-b-[14px] sm:rounded-b-[16px] p-1.5 sm:p-2 pb-3 sm:pb-4 shadow-[0_14px_30px_rgba(47,59,44,.06)] hover:border-[#4E5E4A] transition-colors">
      <Link ref={box} href={`/videos/${v.slug}`} aria-label={`Watch ${v.name}`}
        className={`group relative block w-full ${compact ? "h-[236px] min-[400px]:h-[262px] sm:h-[360px]" : "h-[250px] min-[400px]:h-[280px] sm:h-[380px]"} rounded-t-[84px] sm:rounded-t-[122px] rounded-b-[10px] overflow-hidden bg-[#2F3B2C]`}>
        <img src={v.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        {live && <video src={v.preview} muted loop playsInline autoPlay preload="none" aria-hidden className="absolute inset-0 w-full h-full object-cover" />}
        <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" aria-hidden />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F8F5EF]/90 grid place-items-center text-[#2F3B2C] shadow-lg transition-transform group-hover:scale-110" aria-hidden>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
        </span>
        <span className="absolute right-2.5 bottom-2.5 sm:right-3.5 sm:bottom-3 rounded-full bg-black/55 text-white text-[11.5px] sm:text-[12px] px-2 py-0.5 tabular-nums" aria-hidden>{clock(v.seconds)}</span>
      </Link>
      <div className="px-1 sm:px-1.5 pt-2.5 sm:pt-3 text-center">
        <h3 className="nr-serif text-[16px] sm:text-[20px] leading-tight text-[#2F3B2C]">{v.name}</h3>
        <p className="text-[11.5px] sm:text-[13px] text-[#4E5E4A] mt-1 sm:mt-0.5">{v.occasion} · Video · {v.seconds}s</p>
      </div>
    </article>
  );
}
