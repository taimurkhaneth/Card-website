/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hamid-rameen";
const M = "/music/piya-ghar-aaya-220.mp3";

export const hamidRameen: WeddingSite = {
  slug: "hamid-rameen",
  sample: true,
  theme: "look",
  bride: "Rameen",
  groom: "Hamid",
  brideFull: "Rameen Gilani",
  groomFull: "Hamid Bukhari",
  urdu: "حامد و رامین",
  groomFamily: "Bukhari Family",
  brideFamily: "Gilani Family",
  city: "Multan, Pakistan",
  bismillah: true,
  hero: `${A}/terrace.webp`,
  art: { baraat: `${A}/baraat.webp`, boat: `${A}/boat.webp`, bridehome: `${A}/bridehome.webp`, groomhome: `${A}/groomhome.webp`, map: `${A}/map.webp`, masjid: `${A}/masjid.webp`, night: `${A}/night.webp`, tent: `${A}/tent.webp`, terrace: `${A}/terrace.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "dawn", "bg": "night", "bg2": "map", "focus": [50, 50], "zoom": 1.6, "hint": "Tap to light up the kingdom", "label": "Light the kingdom"}, "hero": {"bg": "terrace", "box": [14, 24, 86, 62]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Across our kingdom", "eventsSub": "{N} stops for the procession {for}", "eventTag": "Stop {i}", "ev": {"mehndi": "bridehome", "nikah": "masjid", "baraat": "tent", "walima": "groomhome"}, "evBg": "map", "mover": "baraat", "day": "baraat", "gate": {"img": "boat", "anim": "swing"}, "replyTitle": "Send a boat across", "replyHint": "Tap the boat to send your reply", "endLine": "Shaadi Mubarak", "fx": "gold", "vars": {"--ink": "#3A2416", "--accent": "#A3341F", "--bg": "#F5ECD8", "--cover": "#14213D", "--line": "rgba(0,0,0,.14)", "--display": "\"Great Vibes\", cursive", "--head": "\"Marcellus\", serif"}},
  bigDay: "baraat",
  intro: "Our city, painted as a little kingdom. Follow the procession from the groom's haveli to the bride's.",
  groomParents: "Syed Faisal Bukhari and Syeda Huma Faisal",
  brideParents: "Syed Imran Gilani and Syeda Asma Imran",
  rsvpBy: "2027-11-19",
  closing: "Thank you for joining our procession.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-12-03", time: "20:00", venue: "Gilani Haveli, Gulgasht", city: "Multan",
      dress: "Vermilion, green and gold", line: "Mehndi at the bride's haveli.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-12-04", time: "16:00", venue: "Shah Rukn-e-Alam Lawn", city: "Multan",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-12-04", time: "20:00", venue: "Shahi Shamiana, Bosan Road", city: "Multan",
      dress: "Formal, red and gold", line: "The procession crosses the river.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-12-06", time: "20:00", venue: "Bukhari Haveli, Cantt", city: "Multan",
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
