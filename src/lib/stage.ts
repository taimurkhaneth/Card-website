import ph from "./placeholders.json";
import type { TemplateRow } from "./types";

const hex = (h: string) => { const n = parseInt(h.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (v: number[]) => "#" + v.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
const mix = (a: number[], b: number[], t: number) => a.map((x, i) => x * (1 - t) + b[i] * t);

/** Backdrop for the phone stage: a deep tone of the card's own artwork, eased toward sage or brown so the phone always stands out. */
export function stageColours(t: TemplateRow) {
  const stops = t.art?.image ? (ph.art as Record<string, string[]>)[t.art.image] : undefined;
  const cols = (stops ?? [t.palette.accent, t.palette.bg]).map(hex);
  // the most colourful of the artwork's tones carries the card's character
  const sat = (c: number[]) => Math.max(...c) - Math.min(...c);
  const base = [...cols].sort((a, b) => sat(b) - sat(a))[0];
  const lum = (base[0] * .3 + base[1] * .59 + base[2] * .11) / 255;
  const anchor = lum > .55 ? hex("#55684B") : hex("#2E2620");      // sage for light cards, brown for dark ones
  const stage = mix(base, anchor, lum > .55 ? .7 : .45);
  const top = mix(stage, [255, 255, 255], .12);
  return { stage: toHex(stage), top: toHex(top) };
}
