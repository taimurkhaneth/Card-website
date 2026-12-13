"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";

const STEPS = [
  { label: "The opening", img: "/home/hero.webp", alt: "A glowing garden archway with an invitation inside", kicker: "THE FIRST TAP", line: "Doors open to soft music and your names.", blurb: "Every invitation begins with an animated opening, so guests feel the occasion before they read a word." },
  { label: "Every function", img: "/home/seal-envelope.webp", alt: "A sage envelope sealed with gold wax", kicker: "MEHNDI · NIKAH · WALIMA", line: "Each function with its own date, time and venue.", blurb: "Guests see the functions they are invited to, each with its own details, in the order they happen." },
  { label: "Live countdown", img: "/home/lily-arch.webp", alt: "An invitation framed by an ivory arch and white lilies", kicker: "COUNTING DOWN", line: "Days, hours and minutes to the Nikah.", blurb: "A live countdown keeps the day close, and updates itself on every phone." },
  { label: "One-tap reply", img: "/home/vellum-seal.webp", alt: "A vellum invitation with a gold wax seal", kicker: "WILL YOU JOIN US?", line: "Joyfully yes · 4 guests · Mehndi and Walima", blurb: "Guests reply in a tap and say how many are coming to each function. You see every answer in your dashboard." },
  { label: "Find the venue", img: "/home/pavilion.webp", alt: "A Mughal garden pavilion seen through carved arches", kicker: "THE VENUE", line: "Open in Google Maps", blurb: "Directions are one tap away, so nobody has to call to ask where the venue is." },
];

/** What a guest sees, step by step, on a phone beside the list. */
export function Journey() {
  const [i, setI] = useState(0);
  const s = STEPS[i];
  return (
    <div className="grid lg:grid-cols-[1fr_340px] gap-14 lg:gap-20 items-center">
      <div>
        <p className="text-[12px] tracking-[.32em] text-[#E8D4A8]">WHAT YOUR GUESTS SEE</p>
        <h2 className="nr-serif text-[36px] sm:text-[46px] leading-[1.1] mt-3 mb-8 max-w-[16ch]">A story that unfolds, one tap at a time</h2>
        <div role="tablist" aria-label="Guest journey" className="grid gap-2.5 max-w-[520px]">
          {STEPS.map((st, k) => (
            <button key={st.label} role="tab" aria-selected={k === i} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
              className={`flex items-center gap-4 min-h-[60px] px-5 rounded-[14px] border text-left transition-colors ${k === i ? "border-[#E8D4A8] bg-[rgba(232,212,168,.14)]" : "border-[rgba(248,245,239,.18)] hover:border-[rgba(248,245,239,.4)]"}`}>
              <span className="w-8 h-8 rounded-full border border-[#E8D4A8] text-[#E8D4A8] nr-serif text-[16px] grid place-items-center shrink-0">{k + 1}</span>
              <span className="nr-serif text-[20px]">{st.label}</span>
            </button>
          ))}
        </div>
        <Link href="/demo/rasm" className="nr-btn nr-btn-gold mt-8">Open a live invitation</Link>
      </div>
      <div className="mx-auto w-full max-w-[320px] text-center">
        <div className="rounded-[44px] bg-[#11160E] p-2.5 shadow-[0_40px_90px_rgba(0,0,0,.5),0_0_0_1px_rgba(232,212,168,.3)]">
          <div className="relative rounded-[35px] overflow-hidden aspect-[300/580]">
            {STEPS.map((st, k) => (
              <img key={st.img} src={st.img} alt={k === i ? st.alt : ""} aria-hidden={k !== i} loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} />
            ))}
            <div className="absolute left-3 right-3 bottom-3 bg-[rgba(248,245,239,.95)] text-[#2F3B2C] rounded-[18px] px-[18px] py-4 text-left">
              <p className="text-[11px] tracking-[.2em] font-bold text-[#4E5E4A]">{s.kicker}</p>
              <p className="nr-serif text-[19px] leading-[1.3] mt-1.5">{s.line}</p>
            </div>
          </div>
        </div>
        <p className="mt-6 text-[15px] leading-relaxed text-[#E3E8DD] min-h-[72px]">{s.blurb}</p>
      </div>
    </div>
  );
}
