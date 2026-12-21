/* Sample wedding website. All people, families and venues are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/jawad-marvi";
const M = "/music/card-chaudhary.mp3";

export const jawadMarvi: WeddingSite = {
  slug: "jawad-marvi",
  sample: true,
  theme: "hala",
  bride: "Marvi",
  groom: "Jawad",
  brideFull: "Marvi Jatoi",
  groomFull: "Jawad Soomro",
  urdu: "جواد و ماروی",
  groomFamily: "Soomro Family",
  brideFamily: "Jatoi Family",
  city: "Hyderabad, Pakistan",
  bismillah: true,
  hero: `${A}/ajrak.webp`,
  art: { court: `${A}/court.webp`, ajrak: `${A}/ajrak.webp`, night: `${A}/night.webp`, ending: `${A}/night.webp`, swing: `${A}/swing.webp`, lattu: `${A}/lattu.webp`, topi: `${A}/topi.webp`, box: `${A}/box.webp`, rilli: `${A}/rilli.webp`, band: `${A}/band.webp` },
  bigDay: "baraat",
  intro: "With the blessings of Allah, the Soomro and Jatoi families invite you to colour our celebrations with your presence.",
  groomParents: "Mr. Ali Nawaz Soomro and Mrs. Shabana Soomro",
  brideParents: "Mr. Ghulam Rasool Jatoi and Mrs. Nasreen Jatoi",
  rsvpBy: "2027-01-08",
  closing: "Come and sit on our jhoola with us.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-01-21", time: "20:00", venue: "The Soomro Haveli", city: "Hyderabad",
      dress: "Bright lacquer colours and ajrak", line: "Henna, lok geet and dancing in the courtyard.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-01-22", time: "16:30", venue: "Jamia Masjid Lawns", city: "Hyderabad",
      dress: "Ivory and green", line: "A blessed ceremony with both families.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-01-22", time: "20:00", venue: "Indus Marquee", city: "Hyderabad",
      dress: "Formal, ajrak shawls welcome", line: "The baraat arrives with drums and shehnai.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-01-24", time: "20:00", venue: "Sindh Club Lawns", city: "Karachi",
      dress: "Formal evening wear", line: "Dinner under the stars.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYN"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "NYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYNY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "YYYY"], ["Nawaz Family", "Taha Nawaz", 6, "YYYY"], ["Jafri Family", "Areej Jafri", 3, "NYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `jawad-marvi-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
