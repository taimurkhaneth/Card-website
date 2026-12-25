/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zain-aleena";
const M = "/music/o-rangrez.mp3";

export const zainAleena: WeddingSite = {
  slug: "zain-aleena",
  sample: true,
  theme: "look",
  bride: "Aleena",
  groom: "Zain",
  brideFull: "Aleena Kirmani",
  groomFull: "Zain Hamdani",
  urdu: "زین و علینہ",
  groomFamily: "Hamdani Family",
  brideFamily: "Kirmani Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/pavilion.webp`,
  art: { baradari: `${A}/baradari.webp`, compass: `${A}/compass.webp`, corner: `${A}/corner.webp`, cypress: `${A}/cypress.webp`, fountain: `${A}/fountain.webp`, lotus: `${A}/lotus.webp`, map: `${A}/map.webp`, night: `${A}/night.webp`, pavilion: `${A}/pavilion.webp`, ending: `${A}/night.webp` },
  look: {"open": {"kind": "zoom", "bg": "map", "props": [{"img": "compass", "x": 50, "y": 56, "w": 64, "idle": "float", "go": "toss"}], "focus": [50, 52], "zoom": 1.8, "hint": "Tap the compass to draw the garden", "label": "Draw the garden"}, "hero": {"bg": "pavilion", "box": [10, 6, 90, 42]}, "kicker": "Shaadi Mubarak", "eventsTitle": "Through the garden", "eventsSub": "{N} pavilions {for}", "eventTag": "Pavilion {i}", "ev": {"mehndi": "cypress", "nikah": "corner", "baraat": "baradari", "walima": "fountain"}, "evBg": "map", "day": "fountain", "gate": {"img": "lotus", "anim": "pop"}, "replyTitle": "Float a lotus", "replyHint": "Tap the lotus to send your reply", "endLine": "Shaadi Mubarak", "fx": "petals", "vars": {"--ink": "#2F3A2C", "--accent": "#6B7F3A", "--bg": "#F4EEDF", "--cover": "#1B2540", "--line": "rgba(0,0,0,.14)", "--display": "\"Great Vibes\", cursive", "--head": "\"Marcellus\", serif"}},
  bigDay: "baraat",
  intro: "Like the four quarters of a Mughal garden, our celebrations meet in the middle. Zain and Aleena invite you to walk the garden with them.",
  groomParents: "Mr. Asif Hamdani and Mrs. Nadia Asif",
  brideParents: "Mr. Rehan Kirmani and Mrs. Sobia Rehan",
  rsvpBy: "2027-09-24",
  closing: "Thank you for walking through our garden.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-10-08", time: "20:00", venue: "Kirmani House, F-7", city: "Islamabad",
      dress: "Sage, rose and gold", line: "Mehndi under the cypress trees.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-10-09", time: "16:00", venue: "Faisal Masjid Lawn", city: "Islamabad",
      dress: "Ivory and white", line: "A blessed Nikah by the water.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-10-09", time: "20:00", venue: "The Garden Pavilion, Chak Shahzad", city: "Islamabad",
      dress: "Formal, emerald and gold", line: "The baraat comes to the pavilion.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-10-11", time: "20:00", venue: "Hamdani House, E-11", city: "Islamabad",
      dress: "Formal evening wear", line: "Walima by the fountains.", images: [], music: M },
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
    slug: `zain-aleena-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
