/* Sample wedding website. All people, families, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/haider-sana";
const M = "/music/aaya-laariye.mp3";

export const haiderSana: WeddingSite = {
  slug: "haider-sana",
  sample: true,
  theme: "phulkari",
  bride: "Sana",
  groom: "Haider",
  brideFull: "Sana Bajwa",
  groomFull: "Haider Cheema",
  urdu: "حیدر و ثناء",
  groomFamily: "Cheema Family",
  brideFamily: "Bajwa Family",
  city: "Faisalabad, Pakistan",
  bismillah: true,
  hero: `${A}/embroidered.webp`,
  art: {cloth: `${A}/cloth.webp`, embroidered: `${A}/embroidered.webp`, p1: `${A}/p1.webp`, p2: `${A}/p2.webp`, p3: `${A}/p3.webp`, motif: `${A}/motif.webp`, couple: `${A}/couple.webp`, cord: `${A}/cord.webp`, ending: `${A}/field.webp`, paper: `${A}/paper.webp` },
  bigDay: "baraat",
  intro: "With joy in our hearts and colour in every thread, the Cheema and Bajwa families invite you to the wedding of Haider and Sana.",
  groomParents: "Ch. Nadeem Cheema and Mrs. Rubina Nadeem",
  brideParents: "Ch. Tariq Bajwa and Mrs. Shazia Tariq",
  rsvpBy: "2027-01-25",
  closing: "Every stitch of this celebration is waiting for you.",
  music: M,
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-02-11", time: "20:00", venue: "The Bajwa Haveli", city: "Faisalabad",
      dress: "Bright Punjabi colours", line: "Tappay, boliyan and dholak in the courtyard.", images: [], music: M },
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-02-12", time: "17:00", venue: "The Bajwa Haveli", city: "Faisalabad",
      dress: "Yellow and mustard", line: "Ubtan, marigolds and the first rasam.", images: [], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-02-12", time: "20:30", venue: "Sarson Gardens", city: "Faisalabad",
      dress: "Phulkari dupattas welcome", line: "Henna, giddha and bhangra under the lights.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-02-13", time: "19:00", venue: "Royal Phulkari Marquee", city: "Faisalabad",
      dress: "Formal traditional", line: "The groom arrives with his family and the dhol.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-02-15", time: "20:00", venue: "The Grand Haveli Hall", city: "Faisalabad",
      dress: "Formal evening wear", line: "Dinner with both families together.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 3, "YNYYY"], ["Qazi Family", "Mariam Qazi", 3, "YYYYY"], ["Siddiqui Family", "Faris Siddiqui", 3, "YNYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYYY"], ["Hashmi Family", "Daniyal Hashmi", 3, "YYYYY"], ["Chughtai Family", "Mehak Chughtai", 4, "NYYYY"],
    ["Rizvi Family", "Saif Rizvi", 3, "YYYYY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYYY"], ["Kazmi Family", "Adeel Kazmi", 2, "NNYYY"],
    ["Farooqi Family", "Hania Farooqi", 4, "NYYYY"], ["Nawaz Family", "Taha Nawaz", 2, "NYYYY"], ["Jafri Family", "Areej Jafri", 4, "YNYYY"],
    ["Sohail Family", "Zain Sohail", 3, "NYYYY"], ["Dar Family", "Maha Dar", 2, "NYYYY"], ["Mughal Family", "Ibrahim Mughal", 5, "YYYYY"],
    ["Anwar Family", "Laiba Anwar", 4, "YNYYY"], ["Khalid Family", "Rameez Khalid", 4, "YNYYY"], ["Yousaf Family", "Noor Yousaf", 4, "YYYYY"],
    ["Bukhari Family", "Ayan Bukhari", 2, "YNYYY"], ["Sarmad Family", "Inara Sarmad", 3, "YYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `haider-sana-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mayon", "mehndi", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
