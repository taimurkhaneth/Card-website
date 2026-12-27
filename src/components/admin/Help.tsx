"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** A small (i) button. Tap it to read what a tool is for and how it helps. */
export function Help({ children, label = "What is this?" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);
  return (
    <span ref={ref} className="relative inline-flex align-middle">
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(o => !o)}
        className={`grid place-items-center h-[22px] w-[22px] rounded-full text-[12px] font-semibold italic font-serif transition ${open ? "bg-kohl text-white" : "bg-[#EDE5D6] text-kohl hover:bg-kohl hover:text-white"}`}>i</button>
      {open && (
        <span role="dialog" className="absolute z-50 left-1/2 -translate-x-1/2 top-[30px] w-[min(340px,80vw)] rounded-xl bg-kohl text-paper text-[14px] leading-relaxed font-normal not-italic font-sans tracking-normal p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,.45)] text-left">
          {children}
        </span>
      )}
    </span>
  );
}
