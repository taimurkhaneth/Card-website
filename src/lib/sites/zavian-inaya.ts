/* Sample wedding website. All people, families, numbers, dates, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zavian-inaya";
const M = "/music/o-rangrez.mp3";

export const zavianInaya: WeddingSite = {
  slug: "zavian-inaya",
  sample: true,
  theme: "truck",
  bride: "Inaya",
  groom: "Zavian",
  brideFull: "Inaya Qamar",
  groomFull: "Zavian Rauf",
  urdu: "زاویان و عنایہ",
  groomFamily: "Rauf Family",
  brideFamily: "Qamar Family",
  city: "Rawalpindi, Pakistan",
  bismillah: true,
  hero: `${A}/closed.webp`,
  music: M,
  bigDay: "baraat",
  intro: "Load up the dhol, the mithai and the whole khandaan. Zavian and Inaya are getting married, and the shaadi wagon has a seat with your name on it.",
  groomParents: "Mr. Abdul Rauf and Mrs. Shazia Rauf",
  brideParents: "Mr. Qamar Iqbal and Mrs. Nusrat Qamar",
  story: [
    { year: "2019", place: "Raja Bazaar, Rawalpindi", text: "Two people, one last plate of chana chaat. He let her have it. She never let him forget it." },
    { year: "2021", place: "The GT Road", text: "A family trip, a flat tyre and four hours at a roadside dhaba. The best chai either of them had ever tasted." },
    { year: "2024", place: "Murree", text: "Mist, pine trees and a ring hidden in a box of patties. Yes, she said, before he had finished chewing." },
    { year: "2026", place: "Rawalpindi", text: "Both families, one table, far too much biryani, and a date was fixed." },
  ],
  rsvpBy: "2027-10-31",
  closing: "Horn OK please. See you at the shaadi!",
  truck: {
    closed: `${A}/closed.webp`, open: `${A}/open.webp`, road: `${A}/road.webp`, truck: `${A}/truck.webp`, rickshaw: `${A}/rickshaw.webp`,
    eyes: `${A}/eyes.webp`, roses: `${A}/roses.webp`, peacock: `${A}/peacock.webp`, border: `${A}/border.webp`, panel: [0.28, 0.366, 0.44, 0.237],
  },
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-11-20", time: "20:00", venue: "The Rauf house, Satellite Town", city: "Rawalpindi",
      dress: "Bright and comfortable", line: "Tappay, dholak and the whole mohalla singing along.", images: [], music: M },
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-11-23", time: "18:30", venue: "The Qamar house, Bahria Town", city: "Rawalpindi",
      dress: "Yellow and marigold", line: "Ubtan, laughter and the bride's best friends.", images: [], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-11-24", time: "20:00", venue: "Rang Mahal Marquee", city: "Rawalpindi",
      dress: "Every colour you own", line: "Henna, dhol and a dance-off between the two families.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-11-26", time: "16:00", venue: "Shahi Bagh Lawn", city: "Rawalpindi",
      dress: "Ivory, red or soft gold", line: "The Nikah, with family and duas.", images: [`${A}/nikah.webp`], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-11-27", time: "19:30", venue: "Shahi Bagh Lawn", city: "Rawalpindi",
      dress: "Formal traditional attire", line: "The groom arrives on a white horse with the full band.", images: [`${A}/baraat.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-11-28", time: "20:00", venue: "Chandni Garden", city: "Rawalpindi",
      dress: "Formal evening wear", line: "Dinner under fairy lights to welcome the new couple.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Dar Family", "Mr. Ahsan Dar", 4, "YYYYYY"], ["Mughal Family", "Mrs. Rida Mughal", 3, "NYYYYY"], ["Sethi Family", "Mr. Faris Sethi", 2, "YNYYYY"],
    ["Lodhi Family", "Mrs. Sana Lodhi", 5, "NNYYYY"], ["Abbasi Family", "Mr. Daniyal Abbasi", 2, "YYYNYY"], ["Rehman Family", "Mrs. Eman Rehman", 4, "NYYYYN"],
    ["Khan Family", "Mr. Shahmir Khan", 3, "YYNYYY"], ["Akhtar Family", "Mrs. Hiba Akhtar", 2, "NNYYYY"], ["Chaudhry Family", "Mr. Rayan Chaudhry", 6, "YYYYYY"],
    ["Rashid Family", "Mrs. Maham Rashid", 2, "NYNYYY"], ["Jafri Family", "Mr. Saif Jafri", 3, "YYYYNY"], ["Yousaf Family", "Mrs. Alina Yousaf", 4, "NNYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `zavian-inaya-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mayon", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
