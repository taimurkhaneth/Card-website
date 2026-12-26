/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hamid-rameen";
const M = "/music/piya-ghar-aaya-220.mp3";

export const hamidRameen: WeddingSite = {
  slug: "hamid-rameen",
  sample: true,
  theme: "map",
  bride: "Rameen",
  groom: "Hamid",
  brideFull: "Rameen Gilani",
  groomFull: "Hamid Bukhari",
  urdu: "حامد و رامین",
  groomFamily: "Bukhari Family",
  brideFamily: "Gilani Family",
  city: "Multan, Pakistan",
  bismillah: true,
  hero: `${A}/map.webp`,
  art: { baraat: `${A}/baraat.webp`, boat: `${A}/boat.webp`, bridehome: `${A}/bridehome.webp`, groomhome: `${A}/groomhome.webp`, map: `${A}/map.webp`, masjid: `${A}/masjid.webp`, night: `${A}/night.webp`, tent: `${A}/tent.webp`, terrace: `${A}/terrace.webp`, ending: `${A}/night.webp` },
  cityMap: {
    map: `${A}/map.webp`, folded: `${A}/night.webp`, cartouche: `${A}/terrace.webp`, balloon: `${A}/baraat.webp`, pin: "/sites/bilal-hareem/pin.webp", compass: `${A}/boat.webp`,
    cartBox: [14, 26, 86, 62], hint: ["Our city, painted as a little kingdom", "Tap to open"], kicker: "are getting married", fx: "stars",
    vars: {"--ink": "#3A2416", "--soft": "#6E5442", "--teal": "#24508A", "--terra": "#A3341F", "--gold": "#B08A2E", "--navy": "#7A1E1A", "--paper": "#F5ECD8", "--line": "rgba(163,52,31,.28)", "--script": "\"Petit Formal Script\", cursive", "--serif": "\"Cormorant Garamond\", Georgia, serif", "background": "radial-gradient(circle at 50% 0, #F7EEDB, #E0CDA6 80%)"},
    openProps: [
      { img: `${A}/baraat.webp`, x: 30, y: 77, w: 56, idle: "enter", go: "walk" },
      { img: `${A}/boat.webp`, x: 68, y: 60, w: 22, idle: "glide", go: "walk", delay: 0.8 },
    ],
    spots: {
      mehndi: { x: 25, y: 38, icon: `${A}/bridehome.webp`, name: "Gilani Haveli" },
      nikah: { x: 72, y: 48, icon: `${A}/masjid.webp`, name: "Shah Rukn-e-Alam Lawn" },
      baraat: { x: 25, y: 70, icon: `${A}/tent.webp`, name: "Shahi Shamiana" },
      walima: { x: 75, y: 82, icon: `${A}/groomhome.webp`, name: "Bukhari Haveli" },
    },
  },
  bigDay: "baraat",
  intro: "Our city, painted as a little kingdom. Follow the procession from the groom's haveli to the bride's.",
  groomParents: "Syed Faisal Bukhari and Syeda Huma Faisal",
  brideParents: "Syed Imran Gilani and Syeda Asma Imran",
  rsvpBy: "2027-11-19",
  closing: "Thank you for joining our procession.",
  music: M,
  events: [
    { id: "mehndi", spot: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-12-03", time: "20:00", venue: "Gilani Haveli, Gulgasht", city: "Multan",
      dress: "Vermilion, green and gold", line: "Mehndi at the bride's haveli.", images: [], music: M },
    { id: "nikah", spot: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-12-04", time: "16:00", venue: "Shah Rukn-e-Alam Lawn", city: "Multan",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", spot: "baraat", name: "Baraat", urdu: "بارات", date: "2027-12-04", time: "20:00", venue: "Shahi Shamiana, Bosan Road", city: "Multan",
      dress: "Formal, red and gold", line: "The procession crosses the river.", images: [], music: M },
    { id: "walima", spot: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-12-06", time: "20:00", venue: "Bukhari Haveli, Cantt", city: "Multan",
      dress: "Formal evening wear", line: "Dinner at the groom's haveli.", images: [], music: M },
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
    slug: `hamid-rameen-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
