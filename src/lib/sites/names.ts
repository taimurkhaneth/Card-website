import type { WeddingSite } from "./types";

const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
export const ordinal = (n: number) => ORD[n] ?? `${n}th`;

/** "Hamza & Ayesha", or "Ayla's fifth birthday". */
export const siteTitle = (s: WeddingSite) => (s.kid?.aqiqah ? `Aqiqah of ${s.kid.name}` : s.kid ? `${s.kid.name}'s ${ordinal(s.kid.age)} birthday` : `${s.groom} & ${s.bride}`);

/** Who receives the replies: "the Rehman and Malik families", or "Mr & Mrs Ahmed". */
export const hostsLine = (s: WeddingSite) =>
  s.kid ? s.kid.hosts : `the ${s.groomFamily.replace(" Family", "")} and ${s.brideFamily.replace(" Family", "")} families`;

/** The first picture a guest sees, so the page can ask for it before anything else. */
export function openingImages(s: WeddingSite): string[] {
  const a = s.art ?? {};
  const byTheme: Record<string, (string | undefined)[]> = {
    princess: [a.cover, a.open], fairy: [a.door, a.doorOpen], mermaid: [a.shell, a.shellOpen],
    unicorn: [a.gate, a.gateOpen], ballerina: [a.box, a.boxOpen], space: [a.pad, a.rocket], dino: [a.egg, a.eggOpen],
    safari: [a.gate, a.gateOpen], pirate: [a.rolled, a.map],
    henna: [s.mehndi?.hand, s.mehndi?.henna], lanterns: [s.night?.unlit, s.night?.garden], truck: [s.truck?.closed, s.truck?.open],
    shalimar: [a.open], phulkari: [a.cloth, a.embroidered], radio: [a.off, a.on], sheesh: [a.hall, a.lit], album: [a.closed, a.open],
    film: [s.film?.seal, s.hero], map: [s.cityMap?.folded, s.cityMap?.map], farmaan: [s.scroll?.rolled, s.scroll?.paper], book: [s.door, s.hero],
  };
  return (byTheme[s.theme ?? ""] ?? [s.hero]).filter((x): x is string => !!x);
}

/** Names on this site written in Urdu: the child or the couple, and the hosts. */
export function urduNames(s: WeddingSite): Record<string, string> {
  const out: Record<string, string> = {};
  if (s.kid) {
    out[s.kid.name] = s.kid.urdu.split(" ")[0];
    out[s.kid.full] = s.kid.urdu;
    out.__g = s.kid.son ? "m" : "f";
  } else {
    const [g, b] = s.urdu.split(/\s+و\s+/);
    if (g && b) { out[s.groom] = g; out[s.bride] = b; out[`${s.groom} & ${s.bride}`] = `${g} و ${b}`; out[`${s.groom}&${s.bride}`] = `${g} و ${b}`; }
  }
  return out;
}
