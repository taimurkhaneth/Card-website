/* Sample wedding website. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/arham-dua";
const M = "/music/maula-mere-maula.mp3";

export const arhamDua: WeddingSite = {
  slug: "arham-dua",
  sample: true,
  theme: "shiraz",
  bride: "Dua",
  groom: "Arham",
  brideFull: "Dua Rizvi",
  groomFull: "Arham Naqvi",
  urdu: "ارحم و دعا",
  groomFamily: "Naqvi Family",
  brideFamily: "Rizvi Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/panel.webp`,
  art: { room: `${A}/room.webp`, panel: `${A}/panel.webp`, night: `${A}/night.webp`, ending: `${A}/night.webp`, arch: `${A}/arch.webp`, rose: `${A}/rose.webp`, lantern: `${A}/lantern.webp`, birds: `${A}/birds.webp`, vase: `${A}/vase.webp`, band: `${A}/band.webp` },
  bigDay: "nikah",
  intro: "By the grace of Allah, Arham and Dua invite you to share the light of a new beginning.",
  groomParents: "Mr. Hasan Naqvi and Mrs. Kiran Hasan",
  brideParents: "Mr. Abbas Rizvi and Mrs. Sadia Abbas",
  rsvpBy: "2027-09-25",
  closing: "Bring your light to our celebrations.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-10-08", time: "20:00", venue: "The Glass House", city: "Islamabad",
      dress: "Jewel tones", line: "Music and henna under coloured lights.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-10-09", time: "17:00", venue: "Faisal Masjid Lawns", city: "Islamabad",
      dress: "Ivory and soft gold", line: "A blessed ceremony with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-10-09", time: "20:30", venue: "Serena Hotel", city: "Islamabad",
      dress: "Formal, sapphire and ruby welcome", line: "The wedding night.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-10-11", time: "20:00", venue: "Monal Pavilion", city: "Islamabad",
      dress: "Formal evening wear", line: "An evening dinner above the city.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `arham-dua-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
