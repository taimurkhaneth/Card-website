/* Sample wedding website. All people, families, numbers, dates, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/areeb-mahnoor";
const M = "/music/mehndi-hai-rachnewali.mp3";

export const areebMahnoor: WeddingSite = {
  slug: "areeb-mahnoor",
  sample: true,
  hidden: true,
  theme: "henna",
  bride: "Mahnoor",
  groom: "Areeb",
  brideFull: "Mahnoor Saeed",
  groomFull: "Areeb Farhan",
  urdu: "اریب و ماہنور",
  groomFamily: "Farhan Family",
  brideFamily: "Saeed Family",
  city: "Karachi, Pakistan",
  bismillah: true,
  hero: `${A}/henna.webp`,
  music: M,
  bigDay: "nikah",
  intro: "Like henna that deepens with time, may this bond grow richer every day. Areeb and Mahnoor invite you to share in their celebrations.",
  groomParents: "Mr. Farhan Siddiq and Mrs. Rubab Farhan",
  brideParents: "Mr. Saeed Akhtar and Mrs. Ambreen Saeed",
  story: [
    { year: "2020", place: "A cousin's Mehndi, Karachi", text: "She had henna on both hands and a paisley drawn for luck. He was the one at the dholki who couldn't stop smiling." },
    { year: "2022", place: "The book fair at Frere Hall", text: "He found the book she had been searching for all afternoon, and wrote one line inside it. She still keeps it." },
    { year: "2024", place: "An evening walk at Sea View", text: "With the waves loud enough to hide his nerves, he asked. Her answer was a single word: haan." },
    { year: "2027", place: "Karachi", text: "Two families met over mithai and chai, and a date was set in henna-red ink." },
  ],
  rsvpBy: "2027-12-31",
  closing: "May your duas stay with us longer than any mehndi.",
  mehndi: {
    hand: `${A}/hand.webp`, henna: `${A}/henna.webp`, together: `${A}/together.webp`, mandala: `${A}/mandala.webp`,
    paisley: `${A}/paisley.webp`, vine: `${A}/vine.webp`, paper: `${A}/paper.webp`, centre: [0.505, 0.462],
  },
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2028-01-15", time: "20:00", venue: "The Saeed residence, DHA", city: "Karachi",
      dress: "Comfortable and colourful", line: "Tappay, laughter and the first beat of the dholak.", images: [], music: M },
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2028-01-18", time: "18:30", venue: "Rang Mahal Courtyard", city: "Karachi",
      dress: "Yellow, saffron or ivory", line: "Ubtan, marigolds and the bride's closest friends.", images: [`${A}/mayon.webp`], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2028-01-19", time: "20:00", venue: "The Rose Terrace", city: "Karachi",
      dress: "Blush, sage and soft jewel tones", line: "Henna, dholki and songs for the bride.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2028-01-21", time: "17:00", venue: "Mehtab Garden Pavilion", city: "Karachi",
      dress: "Ivory, blush or soft pastels", line: "The Nikah beneath a canopy of roses.", images: [`${A}/nikah.webp`], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2028-01-22", time: "19:30", venue: "Mehtab Garden Pavilion", city: "Karachi",
      dress: "Formal traditional attire", line: "The groom arrives to dhol and a shower of rose petals.", images: [`${A}/baraat.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2028-01-23", time: "20:00", venue: "The Garden of Lights", city: "Karachi",
      dress: "Formal evening wear", line: "Dinner under the fairy lights to welcome the new couple.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Rahman Family", "Mr. Salman Rahman", 4, "YYYYYY"], ["Siddiqui Family", "Mrs. Naila Siddiqui", 3, "NYYYYY"], ["Hashmi Family", "Mr. Adeel Hashmi", 2, "YNYYYY"],
    ["Mirza Family", "Mrs. Saba Mirza", 5, "NNYYYY"], ["Baig Family", "Mr. Kamal Baig", 2, "YYYNYY"], ["Chishti Family", "Mrs. Huma Chishti", 4, "NYYYYN"],
    ["Kazmi Family", "Mr. Raza Kazmi", 3, "YYNYYY"], ["Nadeem Family", "Mrs. Iqra Nadeem", 2, "NNYYYY"], ["Jilani Family", "Mr. Waleed Jilani", 6, "YYYYYY"],
    ["Sohail Family", "Mrs. Madiha Sohail", 2, "NYNYYY"], ["Rauf Family", "Mr. Taha Rauf", 3, "YYYYNY"], ["Anwar Family", "Mrs. Sehr Anwar", 4, "NNYYYY"],
    ["Qazi Family", "Mr. Zubair Qazi", 2, "YYYYYY"], ["Awan Family", "Mrs. Fariha Awan", 5, "NYYYNY"], ["Kamal Family", "Mr. Shahzaib Kamal", 3, "YNYYYY"],
    ["Yasin Family", "Mrs. Anum Yasin", 2, "NYYNYY"], ["Tariq Family", "Mr. Haroon Tariq", 4, "YYYYYN"], ["Shah Family", "Mrs. Minal Shah", 3, "NNYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `areeb-mahnoor-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mayon", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
