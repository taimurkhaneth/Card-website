/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/usama-minahil";
const M = "/music/udaari.mp3";

export const usamaMinahil: WeddingSite = {
  slug: "usama-minahil",
  sample: true,
  theme: "map",
  bride: "Minahil",
  groom: "Usama",
  brideFull: "Minahil Javed",
  groomFull: "Usama Rafique",
  urdu: "اسامہ و مناہل",
  groomFamily: "Rafique Family",
  brideFamily: "Javed Family",
  city: "Karachi, Pakistan",
  bismillah: true,
  hero: `${A}/map.webp`,
  art: { clouds: `${A}/clouds.webp`, haveli: `${A}/haveli.webp`, hill: `${A}/hill.webp`, map: `${A}/map.webp`, marquee: `${A}/marquee.webp`, masjid: `${A}/masjid.webp`, pin: `${A}/pin.webp`, plane: `${A}/plane.webp`, roses: `${A}/roses.webp`, ending: `${A}/hill.webp` },
  cityMap: {
    map: `${A}/map.webp`, folded: `${A}/hill.webp`, cartouche: `${A}/clouds.webp`, balloon: `${A}/plane.webp`, pin: `${A}/pin.webp`, compass: `${A}/roses.webp`,
    cartBox: [10, 24, 90, 64], hint: ["A paper plane is flying our news", "Tap to open"], kicker: "are getting married", fx: "petals",
    vars: {"--ink": "#2E3442", "--soft": "#646A78", "--teal": "#5A7FA8", "--terra": "#C0506A", "--gold": "#B8946A", "--navy": "#3E4E78", "--paper": "#F8F3EE", "--line": "rgba(90,127,168,.28)", "--script": "\"Allura\", cursive", "--serif": "\"Gilda Display\", Georgia, serif", "background": "radial-gradient(circle at 50% 0, #FBF7F2, #E6DDD6 80%)"},
    openProps: [
      { img: `${A}/plane.webp`, x: 32, y: 34, w: 36, idle: "glide", go: "fly" },
      { img: `${A}/roses.webp`, x: 78, y: 78, w: 26, idle: "bloom", go: "burst", delay: 0.8 },
    ],
    spots: {
      mehndi: { x: 25, y: 50, icon: `${A}/haveli.webp`, name: "Javed House" },
      nikah: { x: 72, y: 55, icon: `${A}/masjid.webp`, name: "Masjid-e-Tooba Lawn" },
      baraat: { x: 30, y: 76, icon: `${A}/marquee.webp`, name: "The White Marquee" },
      walima: { x: 72, y: 86, icon: `${A}/roses.webp`, name: "Rafique House" },
    },
  },
  bigDay: "baraat",
  intro: "A little paper plane is flying over the city with our news. Usama and Minahil invite you to every stop.",
  groomParents: "Mr. Rafique Ahmed and Mrs. Shazia Rafique",
  brideParents: "Mr. Javed Iqbal and Mrs. Uzma Javed",
  rsvpBy: "2027-02-04",
  closing: "Thank you for flying with us.",
  music: M,
  events: [
    { id: "mehndi", spot: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-02-18", time: "20:00", venue: "Javed House, PECHS", city: "Karachi",
      dress: "Pastels and blush", line: "Mehndi in the haveli courtyard.", images: [], music: M },
    { id: "nikah", spot: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-02-19", time: "16:00", venue: "Masjid-e-Tooba Lawn", city: "Karachi",
      dress: "Ivory and white", line: "A blessed Nikah at the masjid.", images: [], music: M },
    { id: "baraat", spot: "baraat", name: "Baraat", urdu: "بارات", date: "2027-02-19", time: "20:00", venue: "The White Marquee, Clifton", city: "Karachi",
      dress: "Formal, blush and gold", line: "The baraat lands at the marquee.", images: [], music: M },
    { id: "walima", spot: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-02-21", time: "20:00", venue: "Rafique House, DHA Phase 6", city: "Karachi",
      dress: "Formal evening wear", line: "A rose-filled Walima dinner.", images: [], music: M },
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
    slug: `usama-minahil-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
