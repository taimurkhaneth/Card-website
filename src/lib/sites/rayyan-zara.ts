/* Sample wedding website. All people, families, numbers and venues are fictional (from the sample brief). */
import type { WeddingSite } from "./types";

const A = "/sites/rayyan-zara";
const M = "/music/chaap-tilak-rz.mp3";

export const rayyanZara: WeddingSite = {
  slug: "rayyan-zara",
  sample: true,
  theme: "book",
  bride: "Zara",
  groom: "Rayyan",
  brideFull: "Zara Hussain",
  groomFull: "Rayyan Ahmed",
  urdu: "ریان و زارا",
  groomFamily: "Ahmed Family",
  brideFamily: "Hussain Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/together.webp`,
  door: `${A}/door.webp`,
  apart: `${A}/apart.webp`,
  together: `${A}/together.webp`,
  feast: `${A}/feast.webp`,
  knocker: `${A}/knocker.webp`,
  bigDay: "nikah",
  intro: "Together with their families, Rayyan and Zara invite you to celebrate the beginning of their new journey.",
  groomParents: "Mr. Imran Ahmed and Mrs. Saira Imran",
  brideParents: "Mr. Kamran Hussain and Mrs. Nadia Kamran",
  rsvpBy: "2027-02-01",
  music: M,
  events: [
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-02-18", time: "18:00", venue: "The Gulzar Courtyard", city: "Islamabad",
      dress: "Mustard, yellow or ivory", colours: ["#D9A520", "#F2C94C", "#F4EBD8"], line: "A joyful pre-wedding gathering.", images: [`${A}/mayon.webp`], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-02-19", time: "19:00", venue: "Saffron Garden Hall", city: "Islamabad",
      dress: "Colourful traditional attire", colours: ["#2F7A4A", "#A3245C", "#E0A526"], line: "Music, dhol and henna festivities.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-02-20", time: "16:30", venue: "Noor Palace Gardens", city: "Islamabad",
      dress: "Ivory, champagne or soft pastels", colours: ["#F4EBD8", "#E6D3AE", "#E8C4C4"], line: "A serene ceremony with family.", images: [`${A}/together.webp`], music: M,
      video: { src: `${A}/nikah-walk.mp4`, poster: `${A}/nikah-poster.jpg` } },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-02-20", time: "19:30", venue: "Noor Palace Gardens", city: "Islamabad",
      dress: "Formal traditional attire", colours: ["#7A1F2B", "#C9A24E", "#F4EBD8"], line: "The main wedding celebration.", images: [`${A}/baraat.webp`], music: M },
    { id: "sufi", name: "Sufi Night", urdu: "محفلِ قوالی", date: "2027-02-21", time: "20:00", venue: "Mehrab Courtyard", city: "Islamabad",
      dress: "Jewel tones or traditional attire", colours: ["#1F4E5F", "#5B2A6E", "#7A1F2B"], line: "An intimate musical evening.", images: [`${A}/sufi.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-02-22", time: "19:00", venue: "The Ivory Pavilion", city: "Islamabad",
      dress: "Formal evening wear", colours: ["#1E2A44", "#F4EBD8", "#C9A24E"], line: "A graceful reception.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Amin Family", "Haris Amin", 3, "YYYYYN"], ["Qazi Family", "Mariam Qazi", 4, "YYYYYY"], ["Siddiqui Family", "Faris Siddiqui", 2, "YYYYNN"],
    ["Mir Family", "Anum Mir", 5, "YYYYYY"], ["Hashmi Family", "Daniyal Hashmi", 3, "YYYYYN"], ["Chughtai Family", "Mehak Chughtai", 4, "YYYYNY"],
    ["Rizvi Family", "Saif Rizvi", 2, "YYYYYN"], ["Lodhi Family", "Emaan Lodhi", 3, "YYYYYY"], ["Kazmi Family", "Adeel Kazmi", 4, "YYYYNN"],
    ["Farooqi Family", "Hania Farooqi", 2, "YYYYYY"], ["Nawaz Family", "Taha Nawaz", 5, "YYYYYN"], ["Jafri Family", "Areej Jafri", 3, "YYYYNY"],
    ["Sohail Family", "Zain Sohail", 4, "YYYYYN"], ["Dar Family", "Maha Dar", 2, "YYYYYY"], ["Mughal Family", "Ibrahim Mughal", 5, "YYYYNN"],
    ["Anwar Family", "Laiba Anwar", 3, "YYYYYY"], ["Khalid Family", "Rameez Khalid", 4, "YYYYYN"], ["Yousaf Family", "Noor Yousaf", 2, "YYYYNY"],
    ["Bukhari Family", "Ayan Bukhari", 3, "YYYYYN"], ["Sarmad Family", "Inara Sarmad", 4, "YYYYYY"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `rayyan-zara-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mayon", "mehndi", "nikah", "baraat", "sufi", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
