/* Sample wedding website. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/omer-laiba";
const M = "/music/o-piya.mp3";

export const omerLaiba: WeddingSite = {
  slug: "omer-laiba",
  sample: true,
  theme: "qaleen",
  bride: "Laiba",
  groom: "Omer",
  brideFull: "Laiba Hamdani",
  groomFull: "Omer Javed",
  urdu: "عمر و لائبہ",
  groomFamily: "Javed Family",
  brideFamily: "Hamdani Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/carpet.webp`,
  art: { carpet: `${A}/carpet.webp`, garden: `${A}/garden.webp`, haveli: `${A}/haveli.webp`, ending: `${A}/haveli.webp`, rolled: `${A}/rolled.webp`, medallion: `${A}/medallion.webp`, fringe: `${A}/fringe.webp`, peacocks: `${A}/peacocks.webp`, cushions: `${A}/cushions.webp`, cypress: `${A}/cypress.webp` },
  bigDay: "baraat",
  intro: "By the grace of Allah, Omer and Laiba invite you to sit with us on the carpet of a new beginning.",
  groomParents: "Mr. Tariq Javed and Mrs. Rubina Tariq",
  brideParents: "Mr. Saleem Hamdani and Mrs. Nighat Saleem",
  rsvpBy: "2027-11-20",
  closing: "Come and take your place on our carpet.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-12-03", time: "20:00", venue: "The Haveli Courtyard", city: "Lahore",
      dress: "Saffron, rust and green", line: "Henna, dholki and chai under the arches.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-12-04", time: "16:00", venue: "Badshahi Masjid Lawns", city: "Lahore",
      dress: "Ivory and gold", line: "A blessed ceremony with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-12-04", time: "20:00", venue: "Royal Palm Marquee", city: "Lahore",
      dress: "Formal, deep reds and indigo", line: "The grand night of the wedding.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-12-06", time: "20:00", venue: "Pearl Continental Ballroom", city: "Lahore",
      dress: "Formal evening wear", line: "An elegant dinner to begin a new chapter.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `omer-laiba-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
