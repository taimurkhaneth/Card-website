/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ammar-zoha";
const M = "/music/card-kudmayi.mp3";

export const ammarZoha: WeddingSite = {
  slug: "ammar-zoha",
  sample: true,
  theme: "look",
  bride: "Zoha",
  groom: "Ammar",
  brideFull: "Zoha Naseem",
  groomFull: "Ammar Haider",
  urdu: "عمار و ضحیٰ",
  groomFamily: "Haider Family",
  brideFamily: "Naseem Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/skyline.webp`,
  art: { skyline: `${A}/skyline.webp`, carriage: `${A}/carriage.webp`, platform: `${A}/platform.webp`, ending: `${A}/carriage.webp`, train: `${A}/train.webp`, ticket: `${A}/ticket.webp`, bouquet: `${A}/bouquet.webp`, strap: `${A}/strap.webp`, clock: `${A}/clock.webp`, case: `${A}/case.webp` },
  look: {"open": {"kind": "zoom", "bg": "platform", "props": [{"img": "train", "x": 50, "y": 76, "w": 96, "go": "drive"}], "focus": [50, 24], "zoom": 2.6, "hint": "Tap to call the train", "label": "Call the train", "sound": "beep"}, "hero": {"bg": "skyline", "box": [8, 8, 92, 44], "dark": true}, "kicker": "Shaadi Mubarak", "eventsTitle": "Stations on the line", "eventsSub": "{N} stations {for}", "eventTag": "Station {i}", "ev": ["ticket", "bouquet", "strap", "clock"], "mover": "train", "day": "clock", "gate": {"img": "ticket", "anim": "punch"}, "replyTitle": "Punch your ticket", "replyHint": "Tap the ticket to send your reply", "endLine": "Next stop: forever", "vars": {"--ink": "#1F2A3A", "--accent": "#E05A4E", "--bg": "#FBF4E8", "--cover": "#1B2A44", "--line": "rgba(30,140,140,.3)", "--display": "\"Pacifico\", cursive", "--head": "\"Jost\", sans-serif", "--body": "\"Jost\", sans-serif"}},
  bigDay: "baraat",
  intro: "Ammar and Zoha are boarding the line of a lifetime, and there is a seat with your name on it.",
  groomParents: "Mr. Kamran Haider and Mrs. Asma Kamran",
  brideParents: "Mr. Naseem Akhtar and Mrs. Farah Naseem",
  rsvpBy: "2027-03-01",
  closing: "Next stop: forever. Thank you for riding with us.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-03-12", time: "20:00", venue: "The Rooftop, Gulberg", city: "Lahore",
      dress: "Coral, teal and mustard", line: "Music, mehndi and city lights.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-03-13", time: "16:00", venue: "Faisal Town Masjid Lawn", city: "Lahore",
      dress: "Ivory and soft gold", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-03-13", time: "20:00", venue: "The Nishat Hotel", city: "Lahore",
      dress: "Formal, navy and coral", line: "The main stop of the line.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-03-15", time: "20:00", venue: "Avari Ballroom", city: "Lahore",
      dress: "Formal evening wear", line: "The last stop: dinner together.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `ammar-zoha-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
