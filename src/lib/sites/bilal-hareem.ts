/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/bilal-hareem";
const M = "/music/afreen-afreen.mp3";

export const bilalHareem: WeddingSite = {
  slug: "bilal-hareem",
  sample: true,
  theme: "look",
  bride: "Hareem",
  groom: "Bilal",
  brideFull: "Hareem Abbasi",
  groomFull: "Bilal Qureshi",
  urdu: "بلال و حریم",
  groomFamily: "Qureshi Family",
  brideFamily: "Abbasi Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/panel.webp`,
  art: { arch: `${A}/arch.webp`, iris: `${A}/iris.webp`, jaali: `${A}/jaali.webp`, map: `${A}/map.webp`, medallion: `${A}/medallion.webp`, panel: `${A}/panel.webp`, pin: `${A}/pin.webp`, terrace: `${A}/terrace.webp`, tulips: `${A}/tulips.webp`, ending: `${A}/terrace.webp` },
  look: {"open": {"kind": "zoom", "bg": "panel", "props": [{"img": "jaali", "x": 50, "y": 50, "w": 74, "idle": "float", "go": "fade"}], "focus": [50, 50], "zoom": 1.5, "hint": "Tap the jaali to look inside", "label": "Open the jaali"}, "hero": {"bg": "panel", "box": [18, 22, 82, 78]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Inlaid in marble", "eventsSub": "{N} celebrations {for}", "eventTag": "Inlay {i}", "ev": {"mehndi": "tulips", "nikah": "iris", "baraat": "medallion", "walima": "arch"}, "evBg": "map", "day": "medallion", "gate": {"img": "jaali", "anim": "spin"}, "replyTitle": "Open the marble jaali", "replyHint": "Tap the jaali to send your reply", "endLine": "Forever in marble and gold", "fx": "gold", "vars": {"--ink": "#23302E", "--accent": "#9B2C2C", "--bg": "#F7F4EE", "--cover": "#1D2A3A", "--line": "rgba(0,0,0,.14)", "--display": "\"Great Vibes\", cursive", "--head": "\"Marcellus\", serif"}},
  bigDay: "baraat",
  intro: "Set in marble and gold, two families become one. Bilal and Hareem invite you to every celebration.",
  groomParents: "Mr. Naveed Qureshi and Mrs. Saima Naveed",
  brideParents: "Mr. Kashif Abbasi and Mrs. Rabia Kashif",
  rsvpBy: "2027-10-29",
  closing: "Thank you for being part of our story.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-11-12", time: "20:00", venue: "Abbasi House, DHA Phase 5", city: "Lahore",
      dress: "Green, red and gold", line: "Mehndi, dholki and red tulips.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-11-13", time: "16:00", venue: "Badshahi Masjid Lawn", city: "Lahore",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-11-13", time: "20:00", venue: "The Royal Palm Marquee", city: "Lahore",
      dress: "Formal, red and gold", line: "The baraat arrives at the marble hall.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-11-15", time: "20:00", venue: "Qureshi House Garden, Gulberg", city: "Lahore",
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
