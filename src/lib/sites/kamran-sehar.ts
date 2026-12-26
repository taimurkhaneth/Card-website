/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/kamran-sehar";
const M = "/music/aaj-sajeya.mp3";

export const kamranSehar: WeddingSite = {
  slug: "kamran-sehar",
  sample: true,
  theme: "look",
  bride: "Sehar",
  groom: "Kamran",
  brideFull: "Sehar Baig",
  groomFull: "Kamran Shah",
  urdu: "کامران و سحر",
  groomFamily: "Shah Family",
  brideFamily: "Baig Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/colonnade.webp`,
  art: { box: `${A}/box.webp`, burner: `${A}/burner.webp`, carriage: `${A}/carriage.webp`, colonnade: `${A}/colonnade.webp`, jharokha: `${A}/jharokha.webp`, map: `${A}/map.webp`, night: `${A}/night.webp`, rings: `${A}/rings.webp`, surahi: `${A}/surahi.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "dawn", "bg": "night", "bg2": "colonnade", "focus": [50, 50], "zoom": 1.35, "fx": "stars", "props": [{"img": "carriage", "x": 42, "y": 74, "w": 54, "idle": "enter", "go": "walk"}], "hint": "Tap the carriage to ride to the palace", "label": "Ride to the palace"}, "hero": {"bg": "colonnade", "box": [22, 14, 78, 44]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Through the palace", "eventsSub": "{N} halls {for}", "eventTag": "Hall {i}", "ev": {"mehndi": "surahi", "nikah": "rings", "baraat": "jharokha", "walima": "box"}, "evBg": "map", "mover": "carriage", "day": "burner", "gate": {"img": "box", "anim": "pop"}, "replyTitle": "Open the jewellery box", "replyHint": "Tap the box to send your reply", "endLine": "Shaadi Mubarak", "fx": "gold", "vars": {"--ink": "#26323A", "--accent": "#2F6F8F", "--bg": "#F3F0E8", "--cover": "#101B2A", "--line": "rgba(0,0,0,.14)", "--display": "\"Rouge Script\", cursive", "--head": "\"Gilda Display\", serif", "--nw": "1.05"}},
  bigDay: "baraat",
  intro: "Through the palace arches, under tiles of blue and gold. Kamran and Sehar invite you to every celebration.",
  groomParents: "Syed Arif Shah and Syeda Lubna Arif",
  brideParents: "Mr. Waseem Baig and Mrs. Hina Waseem",
  rsvpBy: "2027-04-29",
  closing: "Thank you for being part of our story.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-05-13", time: "20:00", venue: "Baig House, F-8", city: "Islamabad",
      dress: "Turquoise, white and gold", line: "Mehndi with songs and attar.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-05-14", time: "16:00", venue: "Shah Faisal Masjid Lawn", city: "Islamabad",
      dress: "Ivory and white", line: "A blessed Nikah and the rings.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-05-14", time: "20:00", venue: "The Palace Hall, Serena", city: "Islamabad",
      dress: "Formal, blue and gold", line: "The carriage reaches the palace.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-05-16", time: "20:00", venue: "Shah House, F-6", city: "Islamabad",
      dress: "Formal evening wear", line: "A royal Walima dinner.", images: [], music: M },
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
    slug: `kamran-sehar-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
