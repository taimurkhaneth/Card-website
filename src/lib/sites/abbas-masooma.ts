/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/abbas-masooma";
const M = "/music/manqabat-zehra-60.mp3";

export const abbasMasooma: WeddingSite = {
  slug: "abbas-masooma",
  sample: true,
  theme: "look",
  bride: "Masooma",
  groom: "Abbas",
  brideFull: "Masooma Kazmi",
  groomFull: "Abbas Jafri",
  urdu: "عباس و معصومہ",
  groomFamily: "Jafri Family",
  brideFamily: "Kazmi Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/arch.webp`,
  art: { pool: `${A}/pool.webp`, arch: `${A}/arch.webp`, night: `${A}/night.webp`, ending: `${A}/night.webp`, lamp: `${A}/lamp.webp`, hanging: `${A}/hanging.webp`, diya: `${A}/diya.webp`, bakhoor: `${A}/bakhoor.webp`, tray: `${A}/tray.webp` },
  look: {"open": {"kind": "dim", "bg": "arch", "props": [{"img": "diya", "x": 50, "y": 86, "w": 40, "idle": "glow", "go": "glow"}], "focus": [50, 56], "zoom": 1.8, "hint": "Tap the diya to light the lamps", "label": "Light the lamps", "sound": "sparkle"}, "hero": {"bg": "arch", "box": [24, 40, 76, 74], "card": true}, "kicker": "Ya Ali Madad", "eventsTitle": "Five lamps, one path", "eventsSub": "{N} lamps lit {for}", "eventTag": "Lamp {i}", "ev": ["lamp", "hanging", "bakhoor", "diya"], "evBg": "pool", "day": "tray", "gate": {"img": "diya", "anim": "glow"}, "replyTitle": "Light a lamp", "replyHint": "Tap the diya to send your reply", "endLine": "Mubarak ho", "fx": "gold", "vars": {"--ink": "#2A2318", "--accent": "#9A6A1E", "--bg": "#F6EEDC", "--cover": "#120E08", "--line": "rgba(154,106,30,.3)", "--display": "\"Imperial Script\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "0.95"}},
  bigDay: "nikah",
  intro: "Ya Ali Madad. With the blessings of Allah and the Panjtan Pak, the Jafri and Kazmi families invite you to the wedding of Abbas and Masooma.",
  groomParents: "Syed Mehdi Jafri and Syeda Rubab Jafri",
  brideParents: "Syed Zulfiqar Kazmi and Syeda Tahira Kazmi",
  rsvpBy: "2027-06-01",
  closing: "Remember us in your duas.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-06-17", time: "20:00", venue: "Jafri Residence, Model Town", city: "Lahore",
      dress: "Green, gold and white", line: "Mehndi with manqabat and duas.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-06-18", time: "16:00", venue: "Imambargah Gulistan-e-Zahra Lawn", city: "Lahore",
      dress: "Ivory and white", line: "The Nikah, with duas for the couple.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-06-18", time: "20:00", venue: "Nishat Marquee", city: "Lahore",
      dress: "Formal, emerald and gold", line: "Five lamps light the way home.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-06-20", time: "20:00", venue: "Faletti's Hotel", city: "Lahore",
      dress: "Formal evening wear", line: "A dinner to celebrate the new home.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `abbas-masooma-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
