"use client";
/* eslint-disable @next/next/no-img-element */
/* Hand-drawn pieces around the cream sections of the home page. Each one rises into place when it comes on
   screen, drifts a little against the scroll, and the branches sway. The lantern swings when touched. */
import { useEffect, useRef, useState } from "react";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: .15 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, on] as const;
}

/** Moves the element by `speed` × its distance from the middle of the screen. */
function useDrift<T extends HTMLElement>(speed: number) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current; if (!el || !speed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const go = () => { raf = 0; const r = el.getBoundingClientRect(); const d = r.top + r.height / 2 - window.innerHeight / 2; el.style.setProperty("--drift", `${(-d * speed).toFixed(1)}px`); };
    const on = () => { if (!raf) raf = requestAnimationFrame(go); };
    go(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [speed]);
  return ref;
}

export function Deco({ src, className = "", speed = .06, sway, from = "up", delay = 0 }: {
  src: string; className?: string; speed?: number; sway?: "tl" | "tr" | "bl" | "br"; from?: "up" | "left" | "right"; delay?: number;
}) {
  const [ref, on] = useInView<HTMLDivElement>();
  const drift = useDrift<HTMLDivElement>(speed);
  return (
    <div ref={drift} aria-hidden className={`nr-deco pointer-events-none select-none ${className}`}>
      <div ref={ref} className={`nr-deco-in from-${from} ${on ? "on" : ""}`} style={{ transitionDelay: `${delay}ms` }}>
        <img src={src} alt="" loading="lazy" draggable={false} className={`w-full h-auto ${sway ? `nr-sway nr-sway-${sway}` : ""}`} />
      </div>
    </div>
  );
}

/** The jasmine arch corner with its lantern hanging free: it sways on its own and swings when touched. */
export function LanternCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  const [ref, on] = useInView<HTMLDivElement>();
  const drift = useDrift<HTMLDivElement>(.04);
  const [hit, setHit] = useState(0);
  return (
    <div ref={drift} className={`nr-deco z-10 pointer-events-none select-none ${className}`} style={flip ? { transform: "scaleX(-1) translateY(var(--drift,0))" } : undefined}>
      <div ref={ref} className={`nr-deco-in from-${flip ? "right" : "left"} ${on ? "on" : ""} relative`}>
        <img src="/home/deco/lantern-corner.webp" alt="" aria-hidden loading="lazy" draggable={false} className="w-full h-auto pointer-events-none nr-sway nr-sway-tl" />
        <button type="button" aria-label="Swing the lantern" onPointerEnter={() => setHit(h => h + 1)} onClick={() => setHit(h => h + 1)}
          className="absolute pointer-events-auto cursor-pointer bg-transparent border-0 p-0 [-webkit-tap-highlight-color:transparent]" style={{ left: "33.7%", top: "26.9%", width: "18.7%" }}>
          <img key={hit} src="/home/deco/lantern.webp" alt="" draggable={false} className={`w-full h-auto nr-lantern ${hit ? "nr-lantern-hit" : ""}`} />
        </button>
      </div>
    </div>
  );
}

/** A jasmine sprig under a heading that grows out from the middle. */
export function Divider({ className = "" }: { className?: string }) {
  const [ref, on] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} aria-hidden className={`nr-divider ${on ? "on" : ""} ${className}`}>
      <img src="/home/deco/sprig-b.webp" alt="" className="mx-auto w-[220px] sm:w-[260px] h-auto" />
    </div>
  );
}

/** A lantern hanging on a long chain from the top of a band. Sways, and swings when touched. */
export function HangingLantern({ className = "", chain = 70, delay = 0 }: { className?: string; chain?: number; delay?: number }) {
  const [hit, setHit] = useState(0);
  return (
    <button type="button" aria-label="Swing the lantern" onPointerEnter={() => setHit(h => h + 1)} onClick={() => setHit(h => h + 1)}
      className={`absolute top-0 z-10 bg-transparent border-0 p-0 cursor-pointer [-webkit-tap-highlight-color:transparent] ${className}`}>
      <span key={hit} className={`block nr-lantern ${hit ? "nr-lantern-hit" : ""}`} style={{ transformOrigin: "50% 0", animationDelay: hit ? "0s" : `${delay}ms` }}>
        <span aria-hidden className="block mx-auto w-px bg-gradient-to-b from-[#B8955A]/30 to-[#D9B56C]" style={{ height: chain }} />
        <img src="/home/deco/lantern.webp" alt="" draggable={false} className="block w-full h-auto -mt-1" />
      </span>
    </button>
  );
}

/** A small garden scene that closes inner pages, just above the footer. */
export function PageGarden() {
  return (
    <div aria-hidden className="relative overflow-hidden pt-6 -mb-px">
      <div className="nr-wrap flex items-end justify-center gap-4 sm:gap-10">
        <Deco src="/home/deco/gazebo-vignette.webp" className="!relative hidden sm:block w-[200px] lg:w-[260px] -scale-x-100" from="left" speed={.03} />
        <Deco src="/home/deco/tree-vignette.webp" className="!relative w-[190px] sm:w-[230px] lg:w-[260px]" speed={.02} />
        <Deco src="/home/deco/gazebo-vignette.webp" className="!relative hidden sm:block w-[200px] lg:w-[260px]" from="right" speed={.03} />
      </div>
    </div>
  );
}
