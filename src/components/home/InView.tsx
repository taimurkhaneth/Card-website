"use client";
import { useEffect, useRef } from "react";

/** Fades content up the first time it scrolls into view. */
export function InView({ children, className = "", delay = 0, as: Tag = "div", id }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li"; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag id={id} ref={ref as never} className={`nr-in ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>;
}
