/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/danish-anum";
const M = "/music/card-din-shagna-da.mp3";

export const danishAnum: WeddingSite = {
  slug: "danish-anum",
  sample: true,
  theme: "look",
  bride: "Anum",
  groom: "Danish",
  brideFull: "Anum Rafiq",
  groomFull: "Danish Saleem",
  urdu: "دانش و انعم",
  groomFamily: "Saleem Family",
  brideFamily: "Rafiq Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/town.webp`,
  art: { town: `${A}/town.webp`, night: `${A}/night.webp`, clouds: `${A}/clouds.webp`, ending: `${A}/clouds.webp`, groom: `${A}/groom.webp`, bride: `${A}/bride.webp`, marquee: `${A}/marquee.webp`, masjid: `${A}/masjid.webp`, car: `${A}/car.webp`, house: `${A}/house.webp` },
  look: {"open": {"kind": "dawn", "bg": "night", "bg2": "town", "focus": [50, 50], "zoom": 1.25, "hint": "Tap to wake the town", "label": "Wake the town", "sound": "sparkle"}, "hero": {"bg": "town", "box": [8, 7, 92, 33], "card": true}, "kicker": "Shaadi Mubarak", "eventsTitle": "Around our little town", "eventsSub": "{N} stops across town {for}", "eventTag": "Stop {i}", "ev": {"mehndi": "bride", "nikah": "masjid", "baraat": "marquee", "walima": "groom"}, "evBg": "town", "mover": "car", "day": "car", "gate": {"img": "house", "anim": "pop"}, "replyTitle": "Knock on our door", "replyHint": "Tap your little house to send your reply", "endLine": "See you in town!", "fx": "petals", "vars": {"--ink": "#3A2E28", "--accent": "#C46A5A", "--bg": "#F7F2E8", "--cover": "#26304A", "--line": "rgba(110,150,90,.3)", "--display": "\"Parisienne\", cursive", "--head": "\"Gilda Display\", serif", "--nw": "0.95"}},
  bigDay: "baraat",
  intro: "In our little town, two houses are becoming one family. Danish and Anum invite you to every stop of their wedding.",
  groomParents: "Mr. Saleem Akhtar and Mrs. Nusrat Saleem",
  brideParents: "Mr. Rafiq Ahmed and Mrs. Samina Rafiq",
  rsvpBy: "2027-04-01",
  closing: "Thank you for being part of our little town.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-04-15", time: "20:00", venue: "The Rafiq House, F-10", city: "Islamabad",
      dress: "Pastels and marigold", line: "Mehndi at the bride's house.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-04-16", time: "16:00", venue: "Shah Faisal Masjid Lawn", city: "Islamabad",
      dress: "Ivory and soft gold", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-04-16", time: "20:00", venue: "Grand Marquee, Park Road", city: "Islamabad",
      dress: "Formal, blush and gold", line: "The baraat drives across town.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-04-18", time: "20:00", venue: "Saleem House Garden", city: "Islamabad",
      dress: "Formal evening wear", line: "Dinner on the lawn.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `danish-anum-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
