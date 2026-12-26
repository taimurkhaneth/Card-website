/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/faizan-areesha";
const M = "/music/aaya-laariye.mp3";

export const faizanAreesha: WeddingSite = {
  slug: "faizan-areesha",
  sample: true,
  theme: "look",
  bride: "Areesha",
  groom: "Faizan",
  brideFull: "Areesha Wani",
  groomFull: "Faizan Lone",
  urdu: "فیضان و اریشہ",
  groomFamily: "Lone Family",
  brideFamily: "Wani Family",
  city: "Muzaffarabad, Pakistan",
  bismillah: true,
  hero: `${A}/pavilion.webp`,
  art: { baradari: `${A}/baradari.webp`, box: `${A}/box.webp`, kahwa: `${A}/kahwa.webp`, map: `${A}/map.webp`, night: `${A}/night.webp`, pavilion: `${A}/pavilion.webp`, rabab: `${A}/rabab.webp`, samovar: `${A}/samovar.webp`, shikara: `${A}/shikara.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "iris", "bg": "night", "bg2": "pavilion", "focus": [22, 15], "fx": "stars", "props": [{"img": "shikara", "x": 46, "y": 76, "w": 50, "idle": "glide", "go": "walk"}], "hint": "Tap to bring the morning over the lake", "label": "Bring the morning"}, "hero": {"bg": "pavilion", "box": [12, 5, 88, 34]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Terrace by terrace", "eventsSub": "{N} terraces {for}", "eventTag": "Terrace {i}", "ev": {"mehndi": "rabab", "nikah": "baradari", "baraat": "box", "walima": "samovar"}, "evBg": "map", "mover": "shikara", "day": "kahwa", "gate": {"img": "shikara", "anim": "swing"}, "replyTitle": "Send a shikara", "replyHint": "Tap the shikara to send your reply", "endLine": "Shaadi Mubarak", "fx": "petals", "vars": {"--ink": "#3A2A1E", "--accent": "#B5452B", "--bg": "#F6EEE3", "--cover": "#1F2A2E", "--line": "rgba(0,0,0,.14)", "--display": "\"Pinyon Script\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "0.9"}},
  bigDay: "baraat",
  intro: "By the chinar trees and the terraced garden, two families meet. Faizan and Areesha invite you to every celebration.",
  groomParents: "Mr. Bashir Lone and Mrs. Shaheen Bashir",
  brideParents: "Mr. Altaf Wani and Mrs. Rukhsana Altaf",
  rsvpBy: "2027-05-27",
  closing: "Thank you for being part of our story.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-06-10", time: "20:00", venue: "Wani House, Upper Chattar", city: "Muzaffarabad",
      dress: "Rust, cream and gold", line: "Mehndi with songs and the rabab.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-06-11", time: "16:00", venue: "Jamia Masjid Lawn", city: "Muzaffarabad",
      dress: "Ivory and white", line: "A blessed Nikah in the garden.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-06-11", time: "20:00", venue: "Shalimar Garden Lawn", city: "Muzaffarabad",
      dress: "Formal, maroon and gold", line: "The baraat arrives by the water.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-06-13", time: "20:00", venue: "Lone House, Gojra", city: "Muzaffarabad",
      dress: "Formal evening wear", line: "Kahwa and Walima dinner.", images: [], music: M },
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
    slug: `faizan-areesha-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
