/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/usama-minahil";
const M = "/music/udaari.mp3";

export const usamaMinahil: WeddingSite = {
  slug: "usama-minahil",
  sample: true,
  theme: "look",
  bride: "Minahil",
  groom: "Usama",
  brideFull: "Minahil Javed",
  groomFull: "Usama Rafique",
  urdu: "اسامہ و مناہل",
  groomFamily: "Rafique Family",
  brideFamily: "Javed Family",
  city: "Karachi, Pakistan",
  bismillah: true,
  hero: `${A}/clouds.webp`,
  art: { clouds: `${A}/clouds.webp`, haveli: `${A}/haveli.webp`, hill: `${A}/hill.webp`, map: `${A}/map.webp`, marquee: `${A}/marquee.webp`, masjid: `${A}/masjid.webp`, pin: `${A}/pin.webp`, plane: `${A}/plane.webp`, roses: `${A}/roses.webp`, ending: `${A}/hill.webp` },
  look: {"open": {"kind": "zoom", "bg": "clouds", "props": [{"img": "plane", "x": 50, "y": 52, "w": 50, "idle": "float", "go": "drive"}], "focus": [50, 50], "zoom": 1.4, "hint": "Tap the paper plane", "label": "Fly the plane"}, "hero": {"bg": "clouds", "box": [10, 24, 90, 66]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Flying over the city", "eventsSub": "{N} landings {for}", "eventTag": "Landing {i}", "ev": {"mehndi": "haveli", "nikah": "masjid", "baraat": "marquee", "walima": "roses"}, "evBg": "map", "mover": "plane", "day": "pin", "gate": {"img": "plane", "anim": "toss"}, "replyTitle": "Send your paper plane", "replyHint": "Tap the plane to send your reply", "endLine": "Shaadi Mubarak", "fx": "petals", "vars": {"--ink": "#2E3442", "--accent": "#C0506A", "--bg": "#F8F3EE", "--cover": "#6F8FAE", "--line": "rgba(0,0,0,.14)", "--display": "\"Great Vibes\", cursive", "--head": "\"Playfair Display\", serif"}},
  bigDay: "baraat",
  intro: "A little paper plane is flying over the city with our news. Usama and Minahil invite you to every stop.",
  groomParents: "Mr. Rafique Ahmed and Mrs. Shazia Rafique",
  brideParents: "Mr. Javed Iqbal and Mrs. Uzma Javed",
  rsvpBy: "2027-02-04",
  closing: "Thank you for flying with us.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-02-18", time: "20:00", venue: "Javed House, PECHS", city: "Karachi",
      dress: "Pastels and blush", line: "Mehndi in the haveli courtyard.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-02-19", time: "16:00", venue: "Masjid-e-Tooba Lawn", city: "Karachi",
      dress: "Ivory and white", line: "A blessed Nikah at the masjid.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-02-19", time: "20:00", venue: "The White Marquee, Clifton", city: "Karachi",
      dress: "Formal, blush and gold", line: "The baraat lands at the marquee.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-02-21", time: "20:00", venue: "Rafique House, DHA Phase 6", city: "Karachi",
      dress: "Formal evening wear", line: "A rose-filled Walima dinner.", images: [], music: M },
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
    slug: `usama-minahil-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
