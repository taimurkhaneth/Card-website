/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zain-aleena";
const M = "/music/o-rangrez.mp3";

export const zainAleena: WeddingSite = {
  slug: "zain-aleena",
  sample: true,
  theme: "map",
  bride: "Aleena",
  groom: "Zain",
  brideFull: "Aleena Kirmani",
  groomFull: "Zain Hamdani",
  urdu: "زین و علینہ",
  groomFamily: "Hamdani Family",
  brideFamily: "Kirmani Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/map.webp`,
  art: { baradari: `${A}/baradari.webp`, compass: `${A}/compass.webp`, corner: `${A}/corner.webp`, cypress: `${A}/cypress.webp`, fountain: `${A}/fountain.webp`, lotus: `${A}/lotus.webp`, map: `${A}/map.webp`, night: `${A}/night.webp`, pavilion: `${A}/pavilion.webp`, ending: `${A}/night.webp` },
  cityMap: {
    map: `${A}/map.webp`, folded: `${A}/night.webp`, cartouche: `${A}/pavilion.webp`, balloon: `${A}/lotus.webp`, pin: `${A}/baradari.webp`, compass: `${A}/compass.webp`,
    cartBox: [10, 7, 90, 40], hint: ["The plan of our garden", "Tap to unfold"], kicker: "are getting married", fx: "petals",
    vars: {"--ink": "#2F3A2C", "--soft": "#66705E", "--teal": "#4E7A5A", "--terra": "#8A6A2E", "--gold": "#A8843C", "--navy": "#2F4A3A", "--paper": "#F4EEDF", "--line": "rgba(78,122,90,.28)", "--script": "\"Alex Brush\", cursive", "--serif": "\"Cormorant Garamond\", Georgia, serif", "background": "radial-gradient(circle at 50% 0, #F6F1E4, #DDD3BC 80%)"},
    openProps: [
      { img: `${A}/compass.webp`, x: 50, y: 52, w: 42, idle: "orbit", go: "fade" },
      { img: `${A}/lotus.webp`, x: 50, y: 78, w: 24, idle: "bloom", go: "burst", delay: 0.6 },
    ],
    openKind: "sweep",
    spots: {
      mehndi: { x: 24, y: 40, icon: `${A}/cypress.webp`, name: "Kirmani House" },
      nikah: { x: 76, y: 40, icon: `${A}/corner.webp`, name: "Faisal Masjid Lawn" },
      baraat: { x: 50, y: 60, icon: `${A}/baradari.webp`, name: "The Garden Pavilion" },
      walima: { x: 76, y: 82, icon: `${A}/fountain.webp`, name: "Hamdani House" },
    },
  },
  bigDay: "baraat",
  intro: "Like the four quarters of a Mughal garden, our celebrations meet in the middle. Zain and Aleena invite you to walk the garden with them.",
  groomParents: "Mr. Asif Hamdani and Mrs. Nadia Asif",
  brideParents: "Mr. Rehan Kirmani and Mrs. Sobia Rehan",
  rsvpBy: "2027-09-24",
  closing: "Thank you for walking through our garden.",
  music: M,
  events: [
    { id: "mehndi", spot: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-10-08", time: "20:00", venue: "Kirmani House, F-7", city: "Islamabad",
      dress: "Sage, rose and gold", line: "Mehndi under the cypress trees.", images: [], music: M },
    { id: "nikah", spot: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-10-09", time: "16:00", venue: "Faisal Masjid Lawn", city: "Islamabad",
      dress: "Ivory and white", line: "A blessed Nikah by the water.", images: [], music: M },
    { id: "baraat", spot: "baraat", name: "Baraat", urdu: "بارات", date: "2027-10-09", time: "20:00", venue: "The Garden Pavilion, Chak Shahzad", city: "Islamabad",
      dress: "Formal, emerald and gold", line: "The baraat comes to the pavilion.", images: [], music: M },
    { id: "walima", spot: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-10-11", time: "20:00", venue: "Hamdani House, E-11", city: "Islamabad",
      dress: "Formal evening wear", line: "Walima by the fountains.", images: [], music: M },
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
    slug: `zain-aleena-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
