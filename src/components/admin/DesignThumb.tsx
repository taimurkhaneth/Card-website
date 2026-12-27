"use client";
import { useState } from "react";

/** The design's picture: the shop picture first, then its artwork, then its colours. */
export function DesignThumb({ slug, image, colors, className = "" }: { slug: string; image?: string | null; colors?: string[]; className?: string }) {
  const srcs = [`/designs/show/${slug}.webp`, image].filter(Boolean) as string[];
  const [i, setI] = useState(0);
  if (i >= srcs.length) return <div className={`${className} grid grid-cols-3`} aria-hidden>{(colors ?? ["#E9E1D2", "#C9B98F", "#2F3B2C"]).slice(0, 3).map((c, k) => <span key={k} style={{ background: c }} />)}</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={srcs[i]} alt="" loading="lazy" onError={() => setI(x => x + 1)} className={`${className} object-cover`} />;
}
