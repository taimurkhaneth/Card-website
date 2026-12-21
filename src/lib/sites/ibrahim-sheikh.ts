/* Sample Aqiqah website. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ibrahim-sheikh";
const M = "/music/inside-out.mp3";

export const ibrahimSheikh: WeddingSite = {
  slug: "ibrahim-sheikh",
  sample: true,
  theme: "rain",
  kid: { name: "Ibrahim", full: "Ibrahim Sheikh", urdu: "ابراہیم شیخ", age: 0, hosts: "Usman and Areej Sheikh", son: true,
    welcome: "Allah has blessed us with a son. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Ibrahim is the name of the Prophet Ibrahim, peace be upon him, the friend of Allah." },
  // Couple fields are not used by these themes.
  bride: "Ibrahim", groom: "Ibrahim", brideFull: "Ibrahim Sheikh", groomFull: "Ibrahim Sheikh", urdu: "ابراہیم شیخ",
  groomFamily: "Usman and Areej Sheikh", brideFamily: "Usman and Areej Sheikh", city: "Faisalabad, Pakistan", bismillah: true,
  hero: `${A}/window.webp`,
  music: M,
  rsvpBy: "2027-08-08",
  closing: "Please keep Ibrahim in your duas.",
  art: {
    street: `${A}/street.webp`,
    window: `${A}/window.webp`,
    rainbow: `${A}/rainbow.webp`,
    umbrella: `${A}/umbrella.webp`,
    duck: `${A}/duck.webp`,
    cloud: `${A}/cloud.webp`,
    pram: `${A}/pram.webp`,
  },
  events: [
    { id: "aqiqah", name: "Aqiqah", date: "2027-08-15", time: "13:30", end: "16:30", venue: "The Sheikh Residence", city: "Faisalabad",
      dress: "Light and comfortable, it is monsoon season", line: "", images: [], music: M },
  ],
  families: ([
    ["Ahmed Family", "Mrs Sana Ahmed", 4],
    ["Khan Family", "Mr Bilal Khan", 3],
    ["Raza Family", "Mrs Hira Raza", 4],
    ["Malik Family", "Mr Usman Malik", 3],
    ["Hussain Family", "Mrs Noor Hussain", 4],
    ["Siddiqui Family", "Mr Farhan Siddiqui", 3],
    ["Ali Family", "Mrs Maryam Ali", 4],
    ["Sheikh Family", "Mr Hamza Sheikh", 3],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `ibrahim-sheikh-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["aqiqah"],
  })),
};
