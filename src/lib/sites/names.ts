import type { WeddingSite } from "./types";

const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
export const ordinal = (n: number) => ORD[n] ?? `${n}th`;

/** "Hamza & Ayesha", or "Ayla's fifth birthday". */
export const siteTitle = (s: WeddingSite) => (s.kid ? `${s.kid.name}'s ${ordinal(s.kid.age)} birthday` : `${s.groom} & ${s.bride}`);

/** Who receives the replies: "the Rehman and Malik families", or "Mr & Mrs Ahmed". */
export const hostsLine = (s: WeddingSite) =>
  s.kid ? s.kid.hosts : `the ${s.groomFamily.replace(" Family", "")} and ${s.brideFamily.replace(" Family", "")} families`;
