/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/asad-hiba";
const M = "/music/chaap-tilak.mp3";

export const asadHiba: WeddingSite = {
  slug: "asad-hiba",
  sample: true,
  theme: "look",
  bride: "Hiba",
  groom: "Asad",
  brideFull: "Hiba Malik",
  groomFull: "Asad Durrani",
  urdu: "اسد و ہبہ",
  groomFamily: "Durrani Family",
  brideFamily: "Malik Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/court.webp`,
  art: { chhatri: `${A}/chhatri.webp`, court: `${A}/court.webp`, elephant: `${A}/elephant.webp`, lamp: `${A}/lamp.webp`, map: `${A}/map.webp`, musicians: `${A}/musicians.webp`, night: `${A}/night.webp`, scroll: `${A}/scroll.webp`, thaal: `${A}/thaal.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "dawn", "bg": "night", "bg2": "court", "focus": [50, 62], "zoom": 1.35, "fx": "stars", "props": [{"img": "elephant", "x": 38, "y": 70, "w": 50, "idle": "enter", "go": "walk"}, {"img": "musicians", "x": 80, "y": 78, "w": 32, "idle": "enter", "go": "walk", "delay": 0.5}], "hint": "Tap to welcome the royal procession", "label": "Welcome the procession"}, "hero": {"bg": "court", "box": [10, 5, 90, 34]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Inside the qila", "eventsSub": "{N} royal gatherings {for}", "eventTag": "Gathering {i}", "ev": {"mehndi": "musicians", "nikah": "scroll", "baraat": "chhatri", "walima": "thaal"}, "evBg": "map", "mover": "elephant", "day": "lamp", "gate": {"img": "scroll", "anim": "pop"}, "replyTitle": "Accept the royal scroll", "replyHint": "Tap the scroll to send your reply", "endLine": "Shaadi Mubarak", "fx": "gold", "vars": {"--ink": "#3B2414", "--accent": "#9E2B25", "--bg": "#F6EBD9", "--cover": "#1C1A2E", "--line": "rgba(0,0,0,.14)", "--display": "\"Luxurious Script\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "1"}},
  bigDay: "baraat",
  intro: "Inside the old fort walls, the drums are ready. Asad and Hiba invite you to every celebration in the qila.",
  groomParents: "Mr. Saleem Durrani and Mrs. Farah Saleem",
  brideParents: "Mr. Tanveer Malik and Mrs. Nighat Tanveer",
  rsvpBy: "2027-02-25",
  closing: "Thank you for being part of our story.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-03-11", time: "20:00", venue: "Malik House, Model Town", city: "Lahore",
      dress: "Mustard, red and green", line: "Dhol, songs and mehndi.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-03-12", time: "16:00", venue: "Wazir Khan Masjid Courtyard", city: "Lahore",
      dress: "Ivory and white", line: "A blessed Nikah with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-03-12", time: "20:00", venue: "Shahi Qila Lawn", city: "Lahore",
      dress: "Formal, red and gold", line: "The baraat enters the qila.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-03-14", time: "20:00", venue: "Durrani House, Gulberg", city: "Lahore",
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
    slug: `asad-hiba-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
