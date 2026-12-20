/* Sample wedding website. All people, families, numbers, dates, venues and the story are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/shahveer-eshal";
const M = "/music/udaari.mp3";

export const shahveerEshal: WeddingSite = {
  slug: "shahveer-eshal",
  sample: true,
  theme: "map",
  bride: "Eshal",
  groom: "Shahveer",
  brideFull: "Eshal Naveed",
  groomFull: "Shahveer Malik",
  urdu: "شاہویر و ایشال",
  groomFamily: "Malik Family",
  brideFamily: "Naveed Family",
  city: "Lahore, Pakistan",
  bismillah: true,
  hero: `${A}/map.webp`,
  music: M,
  bigDay: "nikah",
  intro: "Every road in this city has led us here. Shahveer and Eshal invite you to follow the map through their wedding celebrations.",
  groomParents: "Mr. Tahir Malik and Mrs. Farzana Tahir",
  brideParents: "Mr. Naveed Anjum and Mrs. Saima Naveed",
  story: [
    { year: "2020", place: "By the old fort", text: "Lost on a school trip, she asked the only other person looking at a map. He was lost too." },
    { year: "2022", place: "The bridge over the river", text: "Their first walk together, from one side of the river to the other and back again, twice." },
    { year: "2024", place: "The lake pavilion", text: "At sunset, with ducks as witnesses, he unfolded a hand-drawn map that ended in a question." },
    { year: "2026", place: "The clock tower", text: "The families met where the city keeps its time, and set the date." },
  ],
  rsvpBy: "2027-09-30",
  closing: "Follow the map, and we will be waiting at the end of it.",
  cityMap: {
    map: `${A}/map.webp`, folded: `${A}/folded.webp`, cartouche: `${A}/cartouche.webp`, balloon: `${A}/balloon.webp`, pin: `${A}/pin.webp`, compass: `${A}/compass.webp`,
    spots: {
      home: { x: 24, y: 21, icon: `${A}/house.webp`, name: "The Malik house" },
      marquee: { x: 77, y: 22, icon: `${A}/tent.webp`, name: "Bagh-e-Rang Marquee" },
      garden: { x: 22, y: 59, icon: `${A}/gazebo.webp`, name: "The Rose Garden Pavilion" },
      hall: { x: 77, y: 61, icon: `${A}/hall.webp`, name: "Noor Mahal Hall" },
      riverside: { x: 34, y: 80, icon: `${A}/gazebo.webp`, name: "The Riverside Lawns" },
    },
  },
  events: [
    { id: "dholki", name: "Dholki", urdu: "ڈھولکی", date: "2027-10-14", time: "20:00", venue: "The Malik house, Gulberg", city: "Lahore", spot: "home",
      dress: "Comfortable and colourful", line: "The first beats of the dholak, at home with family.", images: [], music: M },
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-10-16", time: "18:30", venue: "The Malik house, Gulberg", city: "Lahore", spot: "home",
      dress: "Yellow and saffron", line: "Ubtan, marigolds and close friends.", images: [], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-10-17", time: "20:00", venue: "Bagh-e-Rang Marquee", city: "Lahore", spot: "marquee",
      dress: "Mustard, pink and green", line: "Henna, dholki and dancing under the canopy.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-10-19", time: "17:00", venue: "The Rose Garden Pavilion", city: "Lahore", spot: "garden",
      dress: "Ivory, red or soft pastels", line: "The Nikah among family, flowers and duas.", images: [`${A}/nikah.webp`], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-10-20", time: "19:30", venue: "Noor Mahal Hall", city: "Lahore", spot: "hall",
      dress: "Formal traditional attire", line: "The groom arrives on a white horse with the band.", images: [`${A}/baraat.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-10-21", time: "20:00", venue: "The Riverside Lawns", city: "Lahore", spot: "riverside",
      dress: "Formal evening wear", line: "Dinner under the fairy lights by the river.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Nizami Family", "Mr. Hamid Nizami", 4, "YYYYYY"], ["Bukhari Family", "Mrs. Areej Bukhari", 3, "NYYYYY"], ["Rizvi Family", "Mr. Sameer Rizvi", 2, "YNYYYY"],
    ["Farooqi Family", "Mrs. Zoya Farooqi", 5, "NNYYYY"], ["Mahmood Family", "Mr. Ibrahim Mahmood", 2, "YYYNYY"], ["Sarmad Family", "Mrs. Laiba Sarmad", 4, "NYYYYN"],
    ["Kureishi Family", "Mr. Arham Kureishi", 3, "YYNYYY"], ["Zuberi Family", "Mrs. Misha Zuberi", 2, "NNYYYY"], ["Hameed Family", "Mr. Ayan Hameed", 6, "YYYYYY"],
    ["Saeed Family", "Mrs. Noor Saeed", 2, "NYNYYY"], ["Qadri Family", "Mr. Mikaal Qadri", 3, "YYYYNY"], ["Nawabi Family", "Mrs. Anaya Nawabi", 4, "NNYYYY"],
    ["Warsi Family", "Mr. Rameez Warsi", 2, "YYYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `shahveer-eshal-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["dholki", "mayon", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
