/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/taha-iqra";
const M = "/music/mai-heer-teri.mp3";

export const tahaIqra: WeddingSite = {
  slug: "taha-iqra",
  sample: true,
  theme: "look",
  bride: "Iqra",
  groom: "Taha",
  brideFull: "Iqra Sheikh",
  groomFull: "Taha Mirza",
  urdu: "طٰہٰ و اقرا",
  groomFamily: "Mirza Family",
  brideFamily: "Sheikh Family",
  city: "Rawalpindi, Pakistan",
  bismillah: true,
  hero: `${A}/hoop.webp`,
  art: { map: `${A}/map.webp`, hoop: `${A}/hoop.webp`, navy: `${A}/navy.webp`, ending: `${A}/navy.webp`, needle: `${A}/needle.webp`, groom: `${A}/groom.webp`, bride: `${A}/bride.webp`, marquee: `${A}/marquee.webp`, masjid: `${A}/masjid.webp`, spool: `${A}/spool.webp` },
  look: {"open": {"kind": "zoom", "bg": "hoop", "thread": true, "props": [{"img": "needle", "x": 20, "y": 56, "w": 46, "go": "sew"}], "focus": [50, 50], "zoom": 2.4, "hint": "Tap to start stitching", "label": "Start stitching", "sound": "thread"}, "hero": {"bg": "hoop", "box": [24, 37, 76, 63]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Follow the thread", "eventsSub": "{N} stitches {for}", "eventTag": "Stitch {i}", "ev": {"mehndi": "bride", "nikah": "masjid", "baraat": "marquee", "walima": "groom"}, "evBg": "map", "mover": "needle", "day": "spool", "gate": {"img": "spool", "anim": "spin"}, "replyTitle": "Add your stitch", "replyHint": "Tap the thread to send your reply", "endLine": "Stitched together", "vars": {"--ink": "#2B2A33", "--accent": "#B3262A", "--bg": "#F3EEE4", "--cover": "#1E2436", "--line": "rgba(60,80,140,.3)", "--display": "\"Alex Brush\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "1"}},
  bigDay: "baraat",
  intro: "Stitch by stitch, two families are joining into one. Taha and Iqra invite you to follow the thread to every celebration.",
  groomParents: "Mr. Javed Mirza and Mrs. Ghazala Javed",
  brideParents: "Mr. Tariq Sheikh and Mrs. Robina Tariq",
  rsvpBy: "2027-09-01",
  closing: "Thank you for being part of our story, stitch by stitch.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-09-16", time: "20:00", venue: "Sheikh House, Satellite Town", city: "Rawalpindi",
      dress: "Red, indigo and sage", line: "Mehndi, songs and handwork.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-09-17", time: "16:00", venue: "Jamia Masjid Lawn, Saddar", city: "Rawalpindi",
      dress: "Ivory and gold", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-09-17", time: "20:00", venue: "Shalimar Marquee", city: "Rawalpindi",
      dress: "Formal, red and gold", line: "The thread reaches the bride's door.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-09-19", time: "20:00", venue: "Mirza House Garden", city: "Rawalpindi",
      dress: "Formal evening wear", line: "The last stitch: dinner together.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `taha-iqra-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
