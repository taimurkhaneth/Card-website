"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Renders children at a fixed virtual width and scales them down to fit the container's width. */
export function Scaled({ width = 390, height, children, className, scroll }: { width?: number; height: number; children: ReactNode; className?: string; scroll?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS(el.clientWidth / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return (
    <div ref={ref} className={className} style={{ position: "relative", width: "100%", aspectRatio: `${width} / ${height}`, overflow: "hidden" }}>
      <div style={{
        width, height, transform: `scale(${s || 0.0001})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0,
        overflowY: scroll ? "auto" : "hidden", visibility: s ? "visible" : "hidden",
      }}>
        {children}
      </div>
    </div>
  );
}
