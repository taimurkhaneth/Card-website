/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/fahad-sara";
const M = "/music/card-aaj-sajeya.mp3";

export const fahadSara: WeddingSite = {
  slug: "fahad-sara",
  sample: true,
  theme: "look",
  bride: "Sara",
  groom: "Fahad",
  brideFull: "Sara Ilyas",
  groomFull: "Fahad Bashir",
  urdu: "فہد و سارہ",
  groomFamily: "Bashir Family",
  brideFamily: "Ilyas Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/board.webp`,
  art: { board: `${A}/board.webp`, velvet: `${A}/velvet.webp`, night: `${A}/night.webp`, ending: `${A}/night.webp`, pbride: `${A}/pbride.webp`, pgroom: `${A}/pgroom.webp`, dice: `${A}/dice.webp`, dice2: `${A}/dice2.webp`, ring: `${A}/ring.webp`, crown: `${A}/crown.webp` },
  look: {"open": {"kind": "zoom", "bg": "velvet", "props": [{"img": "dice", "x": 36, "y": 70, "w": 22, "idle": "float", "go": "toss"}, {"img": "dice2", "x": 64, "y": 74, "w": 20, "idle": "float", "go": "toss", "delay": 0.15}], "focus": [50, 48], "zoom": 2.2, "hint": "Tap to roll the dice", "label": "Roll the dice", "sound": "beep"}, "hero": {"bg": "board", "box": [26, 37, 74, 64]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Square by square", "eventsSub": "{N} squares on the way home {for}", "eventTag": "Square {i}", "ev": ["pbride", "pgroom", "dice", "ring"], "evBg": "board", "mover": "pgroom", "day": "crown", "gate": {"img": "dice", "bg": "velvet", "anim": "toss"}, "replyTitle": "Your turn to roll", "replyHint": "Tap the dice to send your reply", "endLine": "Game, set, shaadi!", "fx": "confetti", "vars": {"--ink": "#2A1A16", "--accent": "#A3201E", "--bg": "#F6EEDD", "--cover": "#3A0F12", "--line": "rgba(20,90,60,.3)", "--display": "\"Great Vibes\", cursive", "--head": "\"Playfair Display\", serif"}},
  bigDay: "baraat",
  intro: "By the grace of Allah, the game of a lifetime begins. Fahad and Sara invite you to cheer them all the way home.",
  groomParents: "Mr. Bashir Ahmed and Mrs. Rehana Bashir",
  brideParents: "Mr. Ilyas Qureshi and Mrs. Shazia Ilyas",
  rsvpBy: "2027-11-01",
  closing: "Roll the dice with us, one celebration at a time.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-11-12", time: "20:00", venue: "Bashir House Lawn", city: "Lahore",
      dress: "Bright Ludo colours, red, green and gold", line: "Dholki, mehndi and the first roll of the dice.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-11-13", time: "16:00", venue: "Data Darbar Masjid Hall", city: "Lahore",
      dress: "Ivory and gold", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-11-13", time: "20:00", venue: "Royal Palm Marquee", city: "Lahore",
      dress: "Formal, deep red and emerald", line: "The pawns reach the big square.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-11-15", time: "20:00", venue: "Pearl Continental Ballroom", city: "Lahore",
      dress: "Formal evening wear", line: "Home at last: dinner to celebrate.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `fahad-sara-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
