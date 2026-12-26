/* Sample wedding Dawatnama. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/mohsin-fizza";
const M = "/music/manqabat-zehra-60.mp3";

export const mohsinFizza: WeddingSite = {
  slug: "mohsin-fizza",
  sample: true,
  theme: "look",
  bride: "Fizza",
  groom: "Mohsin",
  brideFull: "Fizza Zaidi",
  groomFull: "Mohsin Naqvi",
  urdu: "محسن و فضہ",
  groomFamily: "Naqvi Family",
  brideFamily: "Zaidi Family",
  city: "Karachi, Pakistan",
  bismillah: true,
  hero: `${A}/arch.webp`,
  art: { opennight: `${A}/open-night.webp`, openday: `${A}/open-day.webp`, court: `${A}/court.webp`, arch: `${A}/arch.webp`, night: `${A}/night.webp`, ending: `${A}/open-night.webp`, dl: `${A}/door-l.webp`, dr: `${A}/door-r.webp`, lantern: `${A}/lantern.webp`, zamin: `${A}/zamin.webp`, vase: `${A}/vase.webp`, doves: `${A}/doves.webp`, tile: `${A}/tile.webp` },
  look: {"open": {"kind": "iris", "bg": "opennight", "bg2": "openday", "focus": [50, 34], "fx": "gold", "props": [{"img": "lantern", "x": 50, "y": 34, "w": 26, "idle": "glow", "go": "fade"}, {"img": "doves", "x": 74, "y": 58, "w": 28, "idle": "glide", "go": "fly", "delay": 0.8}], "hint": "Tap the lantern", "label": "Light the lantern"}, "hero": {"bg": "arch", "box": [28, 50, 72, 80]}, "kicker": "Bismillah, Shaadi Mubarak", "eventsTitle": "Courtyard to courtyard", "eventsSub": "{N} blessed gatherings {for}", "eventTag": "Courtyard {i}", "ev": ["lantern", "vase", "doves", "tile"], "day": "doves", "gate": {"img": "zamin", "anim": "swing"}, "replyTitle": "Tie an Imam Zamin", "replyHint": "Tap the Imam Zamin to send your reply", "endLine": "Mubarak ho", "fx": "gold", "vars": {"--ink": "#1E2A3A", "--accent": "#1F6E6A", "--bg": "#F4EFE4", "--cover": "#0F1A24", "--line": "rgba(31,110,106,.3)", "--display": "\"Petit Formal Script\", cursive", "--head": "\"Cormorant Garamond\", serif", "--nw": "0.72"}},
  bigDay: "nikah",
  intro: "With the blessings of Allah and the duas of the Ahl-e-Bayt, the Naqvi and Zaidi families invite you to the wedding of Mohsin and Fizza.",
  groomParents: "Syed Ali Raza Naqvi and Syeda Kaneez Fatima",
  brideParents: "Syed Hasan Zaidi and Syeda Nargis Zaidi",
  rsvpBy: "2027-05-01",
  closing: "Remember us in your duas.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-05-13", time: "20:00", venue: "Naqvi Residence, North Nazimabad", city: "Karachi",
      dress: "Green, ivory and gold", line: "Mehndi with manqabat and duas.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-05-14", time: "16:00", venue: "Imambargah Lawn, Soldier Bazaar", city: "Karachi",
      dress: "Ivory and white", line: "The Nikah, recited with duas for the couple.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-05-14", time: "20:00", venue: "Royal Rodale Banquet", city: "Karachi",
      dress: "Formal, emerald and gold", line: "The bride leaves with an Imam Zamin on her arm.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-05-16", time: "20:00", venue: "Movenpick Ballroom", city: "Karachi",
      dress: "Formal evening wear", line: "A dinner to celebrate the new home.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `mohsin-fizza-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
