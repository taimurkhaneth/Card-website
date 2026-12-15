/* eslint-disable @next/next/no-img-element */
import type { ArtSpec } from "@/lib/types";
import ph from "@/lib/placeholders.json";
import { Ambient } from "./Ambient";

const hex = (h: string) => { const n = parseInt(h.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

/** Nearest swatch to the artwork's own colours, by hue first and lightness second. */
export function nearest<T extends { rgb: number[] }>(art: ArtSpec, pool: T[]): T {
  const stops = (ph.art as Record<string, string[]>)[art.image];
  const cols = stops ? stops.map(hex) : [hex(art.bg ?? "#EEE5D3")];
  const ref = [0, 1, 2].map(i => cols.reduce((a, c) => a + c[i], 0) / cols.length);
  const chroma = (v: number[]) => { const m = (v[0] + v[1] + v[2]) / 3; return [v[0] - m, v[1] - m, v[2] - m, m]; };
  const mag = (v: number[]) => Math.hypot(v[0], v[1], v[2]) || 1;
  const rc = chroma(ref), neutral = mag(rc) < 6;
  let best = pool[0], bd = Infinity;
  for (const p of pool) {
    const pc = chroma(p.rgb);
    const hue = 1 - (pc[0] * rc[0] + pc[1] * rc[1] + pc[2] * rc[2]) / (mag(pc) * mag(rc));
    const d = (neutral ? 0 : hue * 4) + ((pc[3] - rc[3]) / 255) ** 2;
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}

const FABRICS = {
  light: [
    { id: "blush silk", fab: "#E8C3BE", rgb: [232, 195, 190] },
    { id: "ivory silk", fab: "#EADFC9", rgb: [234, 223, 201] },
    { id: "sage silk", fab: "#A7B596", rgb: [167, 181, 150] },
    { id: "champagne silk", fab: "#D8BE93", rgb: [216, 190, 147] },
    { id: "lilac silk", fab: "#C9B7DD", rgb: [201, 183, 221] },
    { id: "powder blue silk", fab: "#B9CDE2", rgb: [185, 205, 226] },
  ],
  dark: [
    { id: "burgundy velvet", fab: "#7A1A2C", rgb: [122, 26, 44] },
    { id: "emerald velvet", fab: "#1D5A40", rgb: [29, 90, 64] },
    { id: "royal velvet", fab: "#24346E", rgb: [36, 52, 110] },
    { id: "plum velvet", fab: "#55234F", rgb: [85, 35, 79] },
  ],
};

const backdrop = (art: ArtSpec) => <div className="art-backdrop" style={{ backgroundImage: `url(${art.image})` }} aria-hidden />;

/** Carved double doors under marigold and rose garlands. They swing inward and the camera moves through. */
export function DoorScene({ art, hint }: { art: ArtSpec; hint: string }) {
  const v = art.dark ? "walnut" : "ivory";
  return (
    <>
      {backdrop(art)}
      <div className="ods-scene">
        <div className="ods-light" aria-hidden />
        <img className="ods-leaf l" src={`/openers/door-leaf-l-${v}.webp`} alt="" draggable={false} />
        <img className="ods-leaf r" src={`/openers/door-leaf-r-${v}.webp`} alt="" draggable={false} />
        <img className="ods-frame" src={`/openers/door-frame-${v}.webp`} alt="" draggable={false} />
        <img className="ods-garland" src="/openers/garland.webp" alt="" draggable={false} />
      </div>
      <Ambient theme="petals" />
      <p className="opx-hint ods-hint">{hint}</p>
    </>
  );
}

/** Silk or velvet drapes, tinted to the card, under a swagged pelmet with gold fringe. */
export function CurtainScene({ art, hint }: { art: ArtSpec; hint: string }) {
  const f = nearest(art, art.dark ? FABRICS.dark : FABRICS.light);
  return (
    <>
      {backdrop(art)}
      <div className="ocs-scene" style={{ ["--fab" as string]: f.fab }}>
        <div className="ocs-light" aria-hidden />
        <div className="ocs-drape l" aria-hidden><i /></div>
        <div className="ocs-drape r" aria-hidden><i /></div>
        <img className="ocs-tie l" src="/openers/tassel.webp" alt="" draggable={false} />
        <img className="ocs-tie r" src="/openers/tassel.webp" alt="" draggable={false} />
        <div className="ocs-valance" aria-hidden />
        <img className="ocs-fringe" src="/openers/fringe.webp" alt="" draggable={false} />
      </div>
      <p className="opx-hint ocs-hint">{hint}</p>
    </>
  );
}
