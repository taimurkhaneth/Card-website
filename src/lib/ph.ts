import data from "./placeholders.json";

const grad = (s?: string[]) => (s ? `linear-gradient(180deg, ${s[0]} 0%, ${s[1]} 34%, ${s[2]} 67%, ${s[3]} 100%)` : undefined);
/** Colour wash painted under a gallery thumbnail while it downloads. */
export const phShow = (slug: string) => grad((data.show as Record<string, string[]>)[slug]);
/** Colour wash painted under a design's artwork while it downloads. */
export const phArt = (src?: string) => (src ? grad((data.art as Record<string, string[]>)[src]) : undefined);
