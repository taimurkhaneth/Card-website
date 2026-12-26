/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/bilal-hareem";
const M = "/music/afreen-afreen.mp3";

export const bilalHareem: WeddingSite = {
  slug: "bilal-hareem",
  sample: true,
  theme: "map",
  bride: "Hareem",
  groom: "Bilal",
  brideFull: "Hareem Abbasi",
  groomFull: "Bilal Qureshi",
  urdu: "بلال و حریم",
  groomFamily: "Qureshi Family",
  brideFamily: "Abbasi Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/map.webp`,
  art: { arch: `${A}/arch.webp`, iris: `${A}/iris.webp`, jaali: `${A}/jaali.webp`, map: `${A}/map.webp`, medallion: `${A}/medallion.webp`, panel: `${A}/panel.webp`, pin: `${A}/pin.webp`, terrace: `${A}/terrace.webp`, tulips: `${A}/tulips.webp`, ending: `${A}/terrace.webp` },
  cityMap: {
    map: `${A}/map.webp`, folded: `${A}/terrace.webp`, cartouche: `${A}/panel.webp`, balloon: `${A}/medallion.webp`, pin: `${A}/pin.webp`, compass: `${A}/jaali.webp`,
    cartBox: [18, 26, 82, 74], hint: ["Inlaid in marble, our wedding map", "Tap to open"], kicker: "are getting married", fx: "gold",
    vars: {"--ink": "#24302E", "--soft": "#5E6866", "--teal": "#1F4E8C", "--terra": "#A3262A", "--gold": "#A8843C", "--navy": "#1F3A6E", "--paper": "#F7F4EE", "--line": "rgba(31,78,140,.25)", "--script": "\"Imperial Script\", cursive", "--serif": "\"Gilda Display\", Georgia, serif", "background": "radial-gradient(circle at 50% 0, #FBFAF7, #E6E1D8 80%)"},
    openProps: [
      { img: `${A}/tulips.webp`, x: 18, y: 76, w: 28, idle: "bloom", go: "burst", delay: 0.2 },
      { img: `${A}/iris.webp`, x: 82, y: 76, w: 28, idle: "bloom", go: "burst", delay: 0.6 },
      { img: `${A}/medallion.webp`, x: 50, y: 50, w: 30, idle: "bloom", go: "burst", delay: 1.0 },
    ],
    spots: {
      mehndi: { x: 28, y: 45, icon: `${A}/tulips.webp`, name: "Abbasi House" },
      nikah: { x: 70, y: 42, icon: `${A}/iris.webp`, name: "Badshahi Masjid Lawn" },
      baraat: { x: 30, y: 70, icon: `${A}/medallion.webp`, name: "The Royal Palm Marquee" },
      walima: { x: 72, y: 76, icon: `${A}/arch.webp`, name: "Qureshi House Garden" },
    },
  },
  bigDay: "baraat",
  intro: "Set in marble and gold, two families become one. Bilal and Hareem invite you to every celebration.",
  groomParents: "Mr. Naveed Qureshi and Mrs. Saima Naveed",
  brideParents: "Mr. Kashif Abbasi and Mrs. Rabia Kashif",
  rsvpBy: "2027-10-29",
  closing: "Thank you for being part of our story.",
  music: M,
  events: [
    { id: "mehndi", spot: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-11-12", time: "20:00", venue: "Abbasi House, DHA Phase 5", city: "Lahore",
      dress: "Green, red and gold", line: "Mehndi, dholki and red tulips.", images: [], music: M },
    { id: "nikah", spot: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-11-13", time: "16:00", venue: "Badshahi Masjid Lawn", city: "Lahore",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", spot: "baraat", name: "Baraat", urdu: "بارات", date: "2027-11-13", time: "20:00", venue: "The Royal Palm Marquee", city: "Lahore",
      dress: "Formal, red and gold", line: "The baraat arrives at the marble hall.", images: [], music: M },
    { id: "walima", spot: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-11-15", time: "20:00", venue: "Qureshi House Garden, Gulberg", city: "Lahore",
      dress: "Formal evening wear", line: "Dinner together to welcome the bride.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"],
    ["Qazi Family", "Mariam Qazi", 2, "YYYN"],
    ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"],
    ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"],
    ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"],
    ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"],
    ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"],
    ["Nawaz Family", "Taha Nawaz", 6, "YYYY"],
    ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `bilal-hareem-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
