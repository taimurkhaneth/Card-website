import type { ArtSpec, SceneSpec } from "./types";

/** Turns an illustrated card into pages: its own cover, then each celebration and the ending,
    all written inside the space the artwork leaves for words. */
export function sceneFromArt(art: ArtSpec): SceneSpec {
  const text: [number, number] = [art.top, art.bottom];
  const base = { bg: art.image, text, w: art.w ?? (art.style ? 84 : 72), x: art.x ?? 50, dark: !!art.dark };
  return {
    opening: "none", closed: art.image, hint: "", aspect: 1.5, nameColor: art.nameColor ?? art.accent,
    pages: [
      { role: "cover", ...base },
      { role: "event", ...base },
      { role: "end", ...base, fx: ["gold"] },
    ],
  };
}
