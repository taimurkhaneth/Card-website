/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/raza-kinza";
const M = "/music/din-shagna-da.mp3";

export const razaKinza: WeddingSite = {
  slug: "raza-kinza",
  sample: true,
  theme: "look",
  bride: "Kinza",
  groom: "Raza",
  brideFull: "Kinza Iqbal",
  groomFull: "Raza Chaudhry",
  urdu: "رضا و کنزہ",
  groomFamily: "Chaudhry Family",
  brideFamily: "Iqbal Family",
  city: "Faisalabad, Pakistan",
  bismillah: true,
  hero: `${A}/arch.webp`,
  art: { arch: `${A}/arch.webp`, chhatri: `${A}/chhatri.webp`, doli: `${A}/doli.webp`, envelope: `${A}/envelope.webp`, gharay: `${A}/gharay.webp`, jhoola: `${A}/jhoola.webp`, map: `${A}/map.webp`, night: `${A}/night.webp`, petals: `${A}/petals.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "zoom", "bg": "arch", "focus": [50, 56], "zoom": 1.8, "fx": "petals", "props": [{"img": "jhoola", "x": 72, "y": 66, "w": 30, "idle": "sway", "go": "fade"}, {"img": "doli", "x": 30, "y": 76, "w": 40, "idle": "enter", "go": "into"}], "hint": "Tap to follow the doli into the garden", "label": "Into the garden"}, "hero": {"bg": "arch", "box": [16, 7, 84, 36]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Through the garden", "eventsSub": "{N} celebrations {for}", "eventTag": "Path {i}", "ev": {"mehndi": "jhoola", "nikah": "chhatri", "baraat": "doli", "walima": "petals"}, "evBg": "map", "mover": "doli", "day": "gharay", "gate": {"img": "petals", "anim": "toss"}, "replyTitle": "Shower the petals", "replyHint": "Tap the petals to send your reply", "endLine": "Shaadi Mubarak", "fx": "petals", "vars": {"--ink": "#34302A", "--accent": "#B4566A", "--bg": "#F8F2EA", "--cover": "#233328", "--line": "rgba(0,0,0,.14)", "--display": "\"Parisienne\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "0.95"}},
  bigDay: "baraat",
  intro: "Through the rose arch and into the garden. Raza and Kinza invite you to every celebration.",
  groomParents: "Ch. Akram Raza and Mrs. Shabana Akram",
  brideParents: "Mr. Zafar Iqbal and Mrs. Samina Zafar",
  rsvpBy: "2027-04-01",
  closing: "Thank you for being part of our garden.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-04-15", time: "20:00", venue: "Iqbal House, Peoples Colony", city: "Faisalabad",
      dress: "Yellow, pink and green", line: "Mehndi on the jhoola.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-04-16", time: "16:00", venue: "Jamia Masjid Lawn, D Ground", city: "Faisalabad",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-04-16", time: "20:00", venue: "Gulzar Marquee, Canal Road", city: "Faisalabad",
      dress: "Formal, pink and gold", line: "The doli leaves the garden.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-04-18", time: "20:00", venue: "Chaudhry House, Madina Town", city: "Faisalabad",
      dress: "Formal evening wear", line: "Walima under the roses.", images: [], music: M },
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
    slug: `raza-kinza-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
