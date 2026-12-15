/* eslint-disable @next/next/no-img-element */
import type { ArtSpec } from "@/lib/types";
import ph from "@/lib/placeholders.json";

/** Paper stocks for the envelope, each with the wax and ribbon that suit it. */
const PAPERS = [
  { id: "ivory", paper: "#EEE5D3", deep: "#D9CCB2", wax: ["#C97D86", "#93404D"], ribbon: "#C9B89A", rgb: [238, 229, 211] },
  { id: "blush", paper: "#EBD3CC", deep: "#D8B4AA", wax: ["#D8B56F", "#9C7630"], ribbon: "#D9A8A6", rgb: [235, 211, 204] },
  { id: "sage", paper: "#9AA585", deep: "#7D8968", wax: ["#E2C47E", "#A0782F"], ribbon: "#B9C2A2", rgb: [154, 165, 133] },
  { id: "lilac", paper: "#CFC2DE", deep: "#B3A3C8", wax: ["#8F6BB0", "#553877"], ribbon: "#B9A5D3", rgb: [207, 194, 222] },
  { id: "champagne", paper: "#D9C6A6", deep: "#C2AB86", wax: ["#8E2F3A", "#5A1620"], ribbon: "#E8D9BE", rgb: [217, 198, 166] },
  { id: "burgundy", paper: "#6C2230", deep: "#521722", wax: ["#E5C985", "#A47E36"], ribbon: "#8D3443", rgb: [108, 34, 48] },
  { id: "navy", paper: "#24304D", deep: "#18213A", wax: ["#E5C985", "#A47E36"], ribbon: "#3A4A70", rgb: [36, 48, 77] },
  { id: "forest", paper: "#3E4A36", deep: "#2C3626", wax: ["#E5C985", "#A47E36"], ribbon: "#56664B", rgb: [62, 74, 54] },
];

const hex = (h: string) => { const n = parseInt(h.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };

export function paperFor(art: ArtSpec) {
  // match the stock to the artwork's own colours (its dominant tones), by hue first and lightness second
  const stops = (ph.art as Record<string, string[]>)[art.image];
  const cols = stops ? stops.map(hex) : [hex(art.bg ?? (art.dark ? "#3A2A28" : "#EEE5D3"))];
  const ref = [0, 1, 2].map(i => cols.reduce((a, c) => a + c[i], 0) / cols.length);
  const chroma = (v: number[]) => { const m = (v[0] + v[1] + v[2]) / 3; return [v[0] - m, v[1] - m, v[2] - m, m]; };
  const rc = chroma(ref);
  const pool = PAPERS.filter(p => (art.dark ? ["burgundy", "navy", "forest"] : ["ivory", "blush", "sage", "lilac", "champagne"]).includes(p.id));
  let best = pool[0], bd = Infinity;
  const mag = (v: number[]) => Math.hypot(v[0], v[1], v[2]) || 1;
  const neutral = mag(rc) < 6; // greys and creams: choose by lightness alone
  for (const p of pool) {
    const pc = chroma(p.rgb);
    const hue = 1 - (pc[0] * rc[0] + pc[1] * rc[1] + pc[2] * rc[2]) / (mag(pc) * mag(rc));
    const d = (neutral ? 0 : hue * 4) + ((pc[3] - rc[3]) / 255) ** 2 + (neutral && p.id !== "ivory" && p.id !== "champagne" ? 1 : 0);
    if (d < bd) { bd = d; best = p; }
  }
  return best;
}

/** Pressed floral relief: solid blossoms and leaves lit by a low light, in a seamless half-drop repeat. */
function emboss(paper: string, dark: boolean) {
  const motif = `<g id="m">
    <path d="M-62 34 C-40 10 -18 6 6 -6 S44 -36 64 -52" fill="none" stroke="#000" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M-38 16 c-18 -4 -28 -16 -26 -30 c16 2 26 14 26 30z M-20 6 c-4 -20 4 -34 18 -36 c4 16 -4 30 -18 36z M22 -20 c-16 -8 -22 -22 -16 -34 c14 6 20 20 16 34z M38 -34 c2 -20 14 -28 28 -26 c-2 16 -12 24 -28 26z M-14 30 c-6 14 -20 20 -32 14 c8 -12 20 -16 32 -14z M24 4 c14 -2 26 6 28 18 c-14 2 -24 -4 -28 -18z"/>
    <g transform="translate(6 -6)"><circle r="7"/><path d="M0 -24 c9 0 13 10 8 17 c9 -3 17 5 13 13 c-3 8 -13 9 -18 3 c1 9 -8 15 -15 10 c-7 -5 -5 -15 2 -17 c-9 -2 -12 -12 -6 -18 c6 -6 15 -3 16 4 c0 -7 0 -12 0 -12z"/></g>
    <g transform="translate(-50 -30) scale(.55)"><circle r="7"/><path d="M0 -24 c9 0 13 10 8 17 c9 -3 17 5 13 13 c-3 8 -13 9 -18 3 c1 9 -8 15 -15 10 c-7 -5 -5 -15 2 -17 c-9 -2 -12 -12 -6 -18 c6 -6 15 -3 16 4 c0 -7 0 -12 0 -12z"/></g>
    <circle cx="66" cy="-54" r="5"/><circle cx="-64" cy="36" r="4"/><circle cx="50" cy="22" r="3.5"/><circle cx="-30" cy="44" r="3"/>
  </g>`;
  const at = (x: number, y: number, r: number, k: number) => `<use href="#m" transform="translate(${x} ${y}) rotate(${r}) scale(${k})"/>`;
  const S = 300;
  const uses = [at(150, 150, 0, 1), at(0, 0, 180, 1), at(S, 0, 180, 1), at(0, S, 180, 1), at(S, S, 180, 1),
    at(0, 150, 90, .62), at(S, 150, 90, .62), at(150, 0, -90, .62), at(150, S, -90, .62)].join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
    <defs>${motif}<filter id="e" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.6" result="b"/>
      <feDiffuseLighting in="b" surfaceScale="${dark ? 1.8 : 2.1}" diffuseConstant="1" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="30"/></feDiffuseLighting>
      <feComponentTransfer in="l" result="lt"><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
      <feFlood flood-color="${paper}" result="p"/>
      <feBlend in="lt" in2="p" mode="soft-light"/>
    </filter></defs>
    <g filter="url(#e)"><rect width="${S}" height="${S}" fill="none"/>${uses}</g>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** A poured wax seal with an irregular rim and the couple's initials pressed into it. */
function WaxSeal({ initials, wax, id }: { initials: string; wax: string[]; id: string }) {
  return (
    <svg viewBox="0 0 140 140" className="opv-seal" aria-hidden>
      <defs>
        <radialGradient id={`${id}g`} cx="38%" cy="32%" r="75%"><stop offset="0" stopColor={wax[0]} /><stop offset=".55" stopColor={wax[0]} stopOpacity=".92" /><stop offset="1" stopColor={wax[1]} /></radialGradient>
        <radialGradient id={`${id}i`} cx="60%" cy="65%" r="70%"><stop offset="0" stopColor={wax[1]} stopOpacity=".0" /><stop offset="1" stopColor={wax[1]} stopOpacity=".55" /></radialGradient>
        <filter id={`${id}s`} x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity=".35" /></filter>
      </defs>
      <path filter={`url(#${id}s)`} fill={`url(#${id}g)`} d="M70 6c9 0 13 5 21 6 9 1 15-2 21 5 6 7 4 13 8 20 4 8 11 12 11 22 0 9-6 13-7 21-1 9 3 16-4 23-7 7-14 4-22 8-8 5-11 12-21 13-10 1-14-6-22-9-8-4-16-1-22-8-6-6-3-14-7-21-4-8-11-12-11-22 0-11 8-15 10-24 2-8-1-15 6-21 7-6 15-2 23-6 8-3 11-7 16-7z" />
      <circle cx="70" cy="70" r="41" fill={`url(#${id}i)`} />
      <circle cx="70" cy="70" r="41" fill="none" stroke="#000" strokeOpacity=".22" strokeWidth="3" />
      <circle cx="70" cy="70" r="38.5" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.2" />
      <circle cx="70" cy="70" r="33" fill="none" stroke="#000" strokeOpacity=".14" strokeWidth="1" strokeDasharray="1.5 3" />
      <text x="71.2" y="82.2" textAnchor="middle" fontSize="34" fill="#000" fillOpacity=".28" style={{ fontFamily: "'Pinyon Script','Great Vibes',cursive" }}>{initials}</text>
      <text x="70" y="81" textAnchor="middle" fontSize="34" fill="#fff" fillOpacity=".55" style={{ fontFamily: "'Pinyon Script','Great Vibes',cursive" }}>{initials}</text>
      <ellipse cx="50" cy="42" rx="16" ry="8" fill="#fff" fillOpacity=".22" transform="rotate(-30 50 42)" />
    </svg>
  );
}

/** Full-screen envelope seen from the back: four embossed flaps meeting at a wax seal. */
export function EnvelopeOpener({ art, initials, slug, card, hint }: { art: ArtSpec; initials: string; slug: string; card: React.ReactNode; hint: string }) {
  const p = paperFor(art);
  const dark = ["burgundy", "navy", "forest"].includes(p.id);
  const tex = emboss(p.paper, dark);
  const ribbon = hash(slug) % 3 === 0;
  const flap = (cls: string) => (
    <div className={`opv-flapwrap ${cls}`}><div className="opv-flap" style={{ backgroundImage: tex }} /></div>
  );
  return (
    <>
      <div className="opv-liner" style={{ backgroundColor: p.deep }} aria-hidden><div className="art-backdrop" style={{ backgroundImage: `url(${art.image})` }} /></div>
      <div className="opv-card">{card}</div>
      <div className="opv-env" style={{ ["--paper" as string]: p.paper, ["--deep" as string]: p.deep }} aria-hidden>
        {flap("b")}{flap("l")}{flap("r")}{flap("t")}
        {ribbon && <><span className="opv-ribbon l" style={{ ["--rb" as string]: p.ribbon }} /><span className="opv-ribbon r" style={{ ["--rb" as string]: p.ribbon }} /></>}
        <WaxSeal initials={initials} wax={p.wax} id={`ws-${slug.replace(/[^a-z0-9]/gi, "")}`} />
      </div>
      <p className={`opx-hint opv-hint ${dark ? "on-dark" : ""}`}>{hint}</p>
    </>
  );
}
