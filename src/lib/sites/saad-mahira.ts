/* Sample wedding website. All people, families, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/saad-mahira";
const M = "/music/ghar-nari.mp3";

export const saadMahira: WeddingSite = {
  slug: "saad-mahira",
  sample: true,
  theme: "radio",
  bride: "Mahira",
  groom: "Saad",
  brideFull: "Mahira Zaidi",
  groomFull: "Saad Hamdani",
  urdu: "سعد و ماہرہ",
  groomFamily: "Hamdani Family",
  brideFamily: "Zaidi Family",
  city: "Karachi, Pakistan",
  bismillah: true,
  hero: `${A}/room.webp`,
  art: {off: `${A}/radio.webp`, on: `${A}/radio-on.webp`, room: `${A}/room.webp`, cassette: `${A}/cassette.webp`, mic: `${A}/mic.webp`, couple: `${A}/couple.webp`, ending: `${A}/rooftop.webp`, paper: `${A}/paper.webp` },
  bigDay: "baraat",
  intro: "Our parents met over an old radio song. Now Saad and Mahira invite you to tune in to their own.",
  groomParents: "Mr. Iqbal Hamdani and Mrs. Nasreen Iqbal",
  brideParents: "Mr. Akhtar Zaidi and Mrs. Shaheen Akhtar",
  rsvpBy: "2027-05-01",
  closing: "Stay tuned. The best song is yet to play.",
  music: M,
  events: [
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-05-20", time: "20:00", venue: "The Zaidi Rooftop", city: "PECHS, Karachi",
      dress: "Bright retro colours", line: "Old songs, dholak and mehndi on the rooftop.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-05-21", time: "17:00", venue: "Masjid-e-Tooba", city: "Karachi",
      dress: "Ivory, white and pastels", line: "The nikah, with family and close friends.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-05-21", time: "20:30", venue: "The Gramophone Hall", city: "Clifton, Karachi",
      dress: "Formal traditional", line: "The main programme of the night.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-05-23", time: "20:00", venue: "Sea Breeze Banquet", city: "Karachi",
      dress: "Formal evening wear", line: "Dinner, and a dedication for every table.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYYY"], ["Qazi Family", "Mariam Qazi", 4, "YYYY"], ["Siddiqui Family", "Faris Siddiqui", 3, "YYYY"],
    ["Mir Family", "Anum Mir", 3, "YYYY"], ["Hashmi Family", "Daniyal Hashmi", 3, "YYYY"], ["Chughtai Family", "Mehak Chughtai", 3, "YYYY"],
    ["Rizvi Family", "Saif Rizvi", 6, "YYYY"], ["Lodhi Family", "Emaan Lodhi", 5, "YYYY"], ["Kazmi Family", "Adeel Kazmi", 2, "YYYY"],
    ["Farooqi Family", "Hania Farooqi", 3, "YYYY"], ["Nawaz Family", "Taha Nawaz", 4, "YYYY"], ["Jafri Family", "Areej Jafri", 4, "YYYY"],
    ["Sohail Family", "Zain Sohail", 4, "YYYY"], ["Dar Family", "Maha Dar", 2, "YYYY"], ["Mughal Family", "Ibrahim Mughal", 3, "YYYY"],
    ["Anwar Family", "Laiba Anwar", 4, "YYYY"], ["Khalid Family", "Rameez Khalid", 4, "YYYY"], ["Yousaf Family", "Noor Yousaf", 5, "YYYY"],
    ["Bukhari Family", "Ayan Bukhari", 2, "YYYY"], ["Sarmad Family", "Inara Sarmad", 5, "YYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `saad-mahira-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
