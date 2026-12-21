/* Sample wedding website. All people, families, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/shayan-alizeh";
const M = "/music/afreen-afreen-sm.mp3";

export const shayanAlizeh: WeddingSite = {
  slug: "shayan-alizeh",
  sample: true,
  theme: "sheesh",
  bride: "Alizeh",
  groom: "Shayan",
  brideFull: "Alizeh Durrani",
  groomFull: "Shayan Khan",
  urdu: "شایان و علیزے",
  groomFamily: "Khan Family",
  brideFamily: "Durrani Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/hall-lit.webp`,
  art: {hall: `${A}/hall.webp`, lit: `${A}/hall-lit.webp`, paper: `${A}/velvet.webp`, ending: `${A}/courtyard.webp`, couple: `${A}/couple.webp`, tile: `${A}/tile.webp`, mirror: `${A}/mirror.webp`, arch: `${A}/arch.webp`, chandelier: `${A}/chandelier.webp` },
  bigDay: "baraat",
  intro: "By the grace of Allah, Shayan and Alizeh invite you to an evening where one light becomes a thousand.",
  groomParents: "Mr. Kamran Khan and Mrs. Uzma Kamran",
  brideParents: "Mr. Asfandyar Durrani and Mrs. Lubna Asfandyar",
  rsvpBy: "2027-10-10",
  closing: "Come and be one of the lights in our hall.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-10-28", time: "20:00", venue: "The Mirror Courtyard", city: "Islamabad",
      dress: "Jewel tones and mirror work", line: "Henna by candlelight and music till late.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-10-29", time: "16:30", venue: "Faisal Masjid Lawns", city: "Islamabad",
      dress: "Ivory and gold", line: "A blessed ceremony with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-10-29", time: "20:00", venue: "The Sheesh Hall", city: "Islamabad",
      dress: "Formal, maroon, black and gold welcome", line: "The grand night under the chandeliers.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-10-31", time: "20:00", venue: "The Crystal Ballroom", city: "Islamabad",
      dress: "Formal evening wear", line: "An elegant dinner to begin a new chapter.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYY"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "YYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYYY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "YYYY"],
    ["Sohail Family", "Zain Sohail", 5, "YYYY"], ["Dar Family", "Maha Dar", 6, "YYYY"], ["Mughal Family", "Ibrahim Mughal", 3, "YYYY"],
    ["Anwar Family", "Laiba Anwar", 2, "YYYY"], ["Khalid Family", "Rameez Khalid", 4, "YYYY"], ["Yousaf Family", "Noor Yousaf", 4, "YYYY"],
    ["Bukhari Family", "Ayan Bukhari", 3, "YYYY"], ["Sarmad Family", "Inara Sarmad", 2, "YYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `shayan-alizeh-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
