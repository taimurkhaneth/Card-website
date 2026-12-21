/* Sample wedding website. All people, families, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/faris-noor";
const M = "/music/piya-ghar-aaya-220.mp3";

export const farisNoor: WeddingSite = {
  slug: "faris-noor",
  sample: true,
  theme: "shalimar",
  bride: "Noor",
  groom: "Faris",
  brideFull: "Noor Qureshi",
  groomFull: "Faris Rehman",
  urdu: "فارس و نور",
  groomFamily: "Rehman Family",
  brideFamily: "Qureshi Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/garden.webp`,
  art: {open: `${A}/garden.webp`, ending: `${A}/night.webp`, pool: `${A}/pool.webp`, diya: `${A}/diya.webp`, lotus: `${A}/fountain.webp`, marble: `${A}/marble.webp`, couple: `${A}/couple.webp`, paper: `${A}/paper.webp` },
  bigDay: "baraat",
  intro: "With the blessings of Allah and their families, Faris and Noor invite you to walk with them through the gardens of their wedding.",
  groomParents: "Mr. Asad Rehman and Mrs. Farah Asad",
  brideParents: "Mr. Javed Qureshi and Mrs. Samina Javed",
  rsvpBy: "2027-03-20",
  closing: "Your presence will make every fountain in our garden dance.",
  music: M,
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-04-08", time: "19:30", venue: "The Rehman Residence", city: "Gulberg, Lahore",
      dress: "Bright and easy, in any colour", line: "Songs, dholak and a lot of laughter at home.", images: [], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-04-09", time: "20:00", venue: "Bagh-e-Gulab Lawns", city: "Lahore",
      dress: "Greens, yellows and gota", line: "Henna, rose petals and dancing under the trees.", images: [], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-04-10", time: "16:00", venue: "Masjid-e-Noor", city: "Model Town, Lahore",
      dress: "White, ivory and soft pastels", line: "A quiet, blessed ceremony with close family.", images: [], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-04-10", time: "19:30", venue: "The Marble Pavilion", city: "Lahore",
      dress: "Formal traditional, jewel tones", line: "The baraat arrives and the garden comes alive.", images: [], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-04-12", time: "20:00", venue: "Shalimar Courtyard Hall", city: "Lahore",
      dress: "Formal evening wear", line: "A graceful dinner to celebrate the new home.", images: [], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 3, "YYYYY"], ["Qazi Family", "Mariam Qazi", 2, "YYYYY"], ["Siddiqui Family", "Faris Siddiqui", 4, "YYYYY"],
    ["Mir Family", "Anum Mir", 4, "YYYYY"], ["Hashmi Family", "Daniyal Hashmi", 4, "YYYYY"], ["Chughtai Family", "Mehak Chughtai", 2, "YYYYY"],
    ["Rizvi Family", "Saif Rizvi", 2, "YYYYY"], ["Lodhi Family", "Emaan Lodhi", 4, "YYYYY"], ["Kazmi Family", "Adeel Kazmi", 6, "YYYYY"],
    ["Farooqi Family", "Hania Farooqi", 3, "NYYYY"], ["Nawaz Family", "Taha Nawaz", 4, "NYYYY"], ["Jafri Family", "Areej Jafri", 4, "NYYYY"],
    ["Sohail Family", "Zain Sohail", 2, "NYYYY"], ["Dar Family", "Maha Dar", 2, "NYYYY"], ["Mughal Family", "Ibrahim Mughal", 3, "NYYYY"],
    ["Anwar Family", "Laiba Anwar", 3, "YYYYY"], ["Khalid Family", "Rameez Khalid", 4, "YYYYY"], ["Yousaf Family", "Noor Yousaf", 6, "YYYYY"],
    ["Bukhari Family", "Ayan Bukhari", 2, "NYYYY"], ["Sarmad Family", "Inara Sarmad", 5, "NYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `faris-noor-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
