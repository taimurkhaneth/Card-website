/* Sample wedding website. All people, families, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/usman-hira";
const M = "/music/din-shagna-da.mp3";

export const usmanHira: WeddingSite = {
  slug: "usman-hira",
  sample: true,
  theme: "album",
  bride: "Hira",
  groom: "Usman",
  brideFull: "Hira Awan",
  groomFull: "Usman Raja",
  urdu: "عثمان و حرا",
  groomFamily: "Raja Family",
  brideFamily: "Awan Family",
  city: "Rawalpindi, Pakistan",
  bismillah: true,
  hero: `${A}/open.webp`,
  art: {closed: `${A}/closed.webp`, open: `${A}/open.webp`, paper: `${A}/paper.webp`, pen: `${A}/pen.webp`, f1: `${A}/f1.webp`, f2: `${A}/f2.webp`, f3: `${A}/f3.webp`, p1: `${A}/p1.webp`, p2: `${A}/p2.webp`, p3: `${A}/p3.webp`, p4: `${A}/p4.webp`, p5: `${A}/p5.webp` },
  bigDay: "nikah",
  intro: "Every family has an album. Ours is about to get its happiest page. Usman and Hira invite you to be in it.",
  groomParents: "Raja Saleem and Mrs. Kausar Saleem",
  brideParents: "Malik Arif Awan and Mrs. Nighat Arif",
  rsvpBy: "2027-08-01",
  closing: "Come and be in our pictures. There is a page saved for you.",
  music: M,
  story: [
    { year: "2021", place: "Murree Road", text: "A cup of chai at a roadside dhaba, and a conversation that never really ended." },
    { year: "2023", place: "Rawalpindi", text: "The two families sat down to dinner together, and it felt like one family." },
    { year: "2024", place: "Murree", text: "Snow, long walks and a promise to keep walking together." },
    { year: "2026", place: "Rawalpindi", text: "Two rings, a yes, and both mothers in tears." },
  ],
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-08-17", time: "20:00", venue: "The Raja Residence", city: "Chaklala, Rawalpindi",
      dress: "Easy and colourful", line: "Old family songs, dholak and chai.", images: [], music: M },
    { id: "nikah", name: "Nikah & Rukhsati", urdu: "نکاح و رخصتی", date: "2027-08-19", time: "17:00", venue: "The Awan House", city: "Satellite Town, Rawalpindi",
      dress: "Ivory, white and soft pastels", line: "Our nikah at home, and Hira's rukhsati with all her family around her.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-08-21", time: "20:00", venue: "Lakeview Banquet", city: "Rawalpindi",
      dress: "Formal evening wear", line: "Dinner with both families, and a few more photos for the album.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 4, "YYY"], ["Qazi Family", "Mariam Qazi", 6, "NYY"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYY"],
    ["Mir Family", "Anum Mir", 3, "NYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "YYY"], ["Chughtai Family", "Mehak Chughtai", 4, "YYY"],
    ["Rizvi Family", "Saif Rizvi", 2, "NYY"], ["Lodhi Family", "Emaan Lodhi", 3, "YYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYY"],
    ["Farooqi Family", "Hania Farooqi", 5, "NYY"], ["Nawaz Family", "Taha Nawaz", 4, "YYY"], ["Jafri Family", "Areej Jafri", 5, "NYY"],
    ["Sohail Family", "Zain Sohail", 5, "NYY"], ["Dar Family", "Maha Dar", 2, "YYY"], ["Mughal Family", "Ibrahim Mughal", 2, "NYY"],
    ["Anwar Family", "Laiba Anwar", 3, "YYY"], ["Khalid Family", "Rameez Khalid", 4, "NYY"], ["Yousaf Family", "Noor Yousaf", 4, "YYY"],
    ["Bukhari Family", "Ayan Bukhari", 4, "YYY"], ["Sarmad Family", "Inara Sarmad", 4, "NYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `usman-hira-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "nikah", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
