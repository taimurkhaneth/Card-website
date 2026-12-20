/* Sample wedding website. All people, families, numbers, dates, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/daniyal-hania";
const M = "/music/mai-heer-teri-night.mp3";

export const daniyalHania: WeddingSite = {
  slug: "daniyal-hania",
  sample: true,
  theme: "lanterns",
  bride: "Hania",
  groom: "Daniyal",
  brideFull: "Hania Zubair",
  groomFull: "Daniyal Hassan",
  urdu: "دانیال و ہانیہ",
  groomFamily: "Hassan Family",
  brideFamily: "Zubair Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/garden.webp`,
  music: M,
  bigDay: "nikah",
  intro: "Under the same moon, two families become one. Daniyal and Hania invite you to light up these nights with them.",
  groomParents: "Mr. Asim Hassan and Mrs. Sadia Asim",
  brideParents: "Mr. Kashif Zubair and Mrs. Lubna Kashif",
  story: [
    { year: "2021", place: "Chand Raat, Anarkali", text: "In the crowd of bangle stalls she dropped a handful of glass bangles. He caught two, and kept talking long after he had handed them back." },
    { year: "2023", place: "A qawwali night, the Walled City", text: "Under a sky full of stars, a single conversation lasted until the last verse was sung." },
    { year: "2025", place: "Nathia Gali", text: "On a cold, clear night in the hills, he asked. She said yes before he could finish." },
    { year: "2026", place: "Lahore", text: "Two families sat together over chai, and the first lantern of this story was lit." },
  ],
  rsvpBy: "2027-11-15",
  closing: "May every lantern we light carry your duas with it.",
  night: {
    garden: `${A}/garden.webp`, frame: `${A}/frame.webp`, lit: `${A}/lantern-lit.webp`, unlit: `${A}/lantern-unlit.webp`,
    sky: `${A}/sky-lantern.webp`, ending: `${A}/ending.webp`,
  },
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-12-05", time: "20:00", venue: "The Hassan residence, Model Town", city: "Lahore",
      dress: "Comfortable and colourful", line: "Songs, tappay and the first beat of the dholak.", images: [], music: M },
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-12-08", time: "19:00", venue: "Chandni Bagh Courtyard", city: "Lahore",
      dress: "Yellow, saffron or marigold", line: "Ubtan, marigolds and diyas for the bride.", images: [`${A}/mayon.webp`], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-12-09", time: "20:00", venue: "Moti Mahal Lawns", city: "Lahore",
      dress: "Jewel tones and bright traditional wear", line: "Henna, dhol and dancing under strings of lights.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-12-10", time: "17:00", venue: "The Moonlit Pavilion", city: "Lahore",
      dress: "Ivory, gold or soft pastels", line: "The Nikah beneath a canopy of jasmine and lanterns.", images: [`${A}/nikah.webp`], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-12-11", time: "20:00", venue: "Sheesh Mahal Gardens", city: "Lahore",
      dress: "Formal traditional attire", line: "The groom arrives with torches, dhol and fireworks.", images: [`${A}/baraat.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-12-12", time: "20:00", venue: "The Lotus Pool Pavilion", city: "Lahore",
      dress: "Formal evening wear", line: "Dinner by the lotus pool to welcome the new couple.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Khan Family", "Mr. Farooq Khan", 4, "YYYYYY"], ["Malik Family", "Mrs. Samina Malik", 3, "NYYYYY"], ["Sheikh Family", "Mr. Usman Sheikh", 2, "YNYYYY"],
    ["Raza Family", "Mrs. Ayesha Raza", 5, "NNYYYY"], ["Qureshi Family", "Mr. Bilal Qureshi", 2, "YYYNYY"], ["Ahmed Family", "Mrs. Nadia Ahmed", 4, "NYYYYN"],
    ["Siddiqui Family", "Mr. Hamza Siddiqui", 3, "YYNYYY"], ["Butt Family", "Mrs. Farah Butt", 2, "NNYYYY"], ["Chaudhry Family", "Mr. Saad Chaudhry", 6, "YYYYYY"],
    ["Javed Family", "Mrs. Hira Javed", 2, "NYNYYY"], ["Mir Family", "Mr. Daniyal Mir", 3, "YYYYNY"], ["Nawaz Family", "Mrs. Sana Nawaz", 4, "NNYYYY"],
    ["Khalid Family", "Mr. Ahmed Khalid", 2, "YYYYYY"], ["Hussain Family", "Mrs. Mehwish Hussain", 5, "NYYYNY"], ["Iqbal Family", "Mr. Zain Iqbal", 3, "YNYYYY"],
    ["Farooq Family", "Mrs. Rabia Farooq", 2, "NYYNYY"], ["Yousaf Family", "Mr. Haris Yousaf", 4, "YYYYYN"], ["Abbasi Family", "Mrs. Mariam Abbasi", 3, "NNYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `daniyal-hania-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mayon", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
