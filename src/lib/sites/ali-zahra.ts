/* Sample wedding website. All people, families, numbers, dates and venues are fictional placeholders. */
import type { WeddingSite } from "./types";

const A = "/sites/ali-zahra";
const M = "/music/maula-mere-maula.mp3";

export const aliZahra: WeddingSite = {
  slug: "ali-zahra",
  sample: true,
  theme: "farmaan",
  bride: "Zahra",
  groom: "Ali",
  brideFull: "Zahra Malik",
  groomFull: "Ali Ahmed",
  urdu: "علی و زہرا",
  groomFamily: "Ahmed Family",
  brideFamily: "Malik Family",
  city: "Islamabad, Pakistan",
  bismillah: true,
  hero: `${A}/nikah.webp`,
  music: M,
  bigDay: "nikah",
  intro: "With the grace of Allah and the blessings of their elders,",
  groomParents: "Mr. Tariq Ahmed and Mrs. Rubina Tariq",
  brideParents: "Mr. Faisal Malik and Mrs. Ayesha Faisal",
  rsvpBy: "2027-03-25",
  scroll: {
    rolled: `${A}/scroll.webp`, roller: `${A}/roller.webp`, seal: `${A}/seal.webp`, sealBroken: `${A}/seal-broken.webp`,
    tassel: `${A}/tassel.webp`, tasselSingle: `${A}/tassel-single.webp`, stamp: `${A}/stamp.webp`, headpiece: `${A}/headpiece.webp`, border: `${A}/border.webp`, paper: `${A}/paper.webp`,
  },
  events: [
    { id: "mayon", name: "Mayon", urdu: "مایوں", date: "2027-04-08", time: "18:00", venue: "Zafar Haveli Courtyard", city: "Islamabad",
      dress: "Yellow, marigold or ivory", line: "An evening of ubtan, marigolds and the bride's closest friends.", images: [`${A}/mayon.webp`], music: M },
    { id: "mehndi", name: "Mehndi", urdu: "مہندی", date: "2027-04-09", time: "19:30", venue: "Gulbahar Lawns", city: "Islamabad",
      dress: "Colourful traditional attire", line: "Dholki, henna and dancing under the garlands.", images: [`${A}/mehndi.webp`], music: M },
    { id: "nikah", name: "Nikah", urdu: "نکاح", date: "2027-04-10", time: "16:00", venue: "Daulat Bagh Pavilion", city: "Islamabad",
      dress: "Ivory, gold or soft pastels", line: "The Nikah, among family and duas.", images: [`${A}/nikah.webp`], music: M },
    { id: "baraat", name: "Baraat", urdu: "بارات", date: "2027-04-10", time: "19:30", venue: "Daulat Bagh Pavilion", city: "Islamabad",
      dress: "Formal traditional attire", line: "The groom arrives with drums, torches and fireworks.", images: [`${A}/baraat.webp`], music: M },
    { id: "walima", name: "Walima", urdu: "ولیمہ", date: "2027-04-12", time: "19:30", venue: "The Lotus Pavilion", city: "Islamabad",
      dress: "Formal evening wear", line: "A dinner by the lotus pool to welcome the new couple.", images: [`${A}/walima.webp`], music: M },
  ],
  families: ([
    ["Qazi Family", "Mariam Qazi", 4, "YYYYN"], ["Khan Family", "Usman Khan", 5, "NYYYY"], ["Malik Family", "Hina Malik", 3, "YYYNN"],
    ["Sheikh Family", "Areeba Sheikh", 4, "NNYYY"], ["Butt Family", "Hamza Butt", 6, "YYYYY"], ["Chaudhry Family", "Sana Chaudhry", 2, "NYNYN"],
    ["Raza Family", "Bilal Raza", 4, "NNYYY"], ["Ahmed Family", "Noor Ahmed", 3, "YYYYN"], ["Siddiqui Family", "Farah Siddiqui", 5, "NYYYY"],
    ["Hussain Family", "Daniyal Hussain", 4, "YNYYY"], ["Abbasi Family", "Mehwish Abbasi", 2, "NNYNY"], ["Javed Family", "Saad Javed", 3, "YYYNN"],
    ["Mirza Family", "Iqra Mirza", 4, "NYYYY"], ["Nawaz Family", "Zain Nawaz", 5, "NNYYY"], ["Farooq Family", "Amina Farooq", 3, "YYYYY"],
    ["Tariq Family", "Omar Tariq", 2, "NYNYY"], ["Rehman Family", "Sadia Rehman", 4, "YNYYN"], ["Yousaf Family", "Kashif Yousaf", 3, "NYYYN"],
  ] as [string, string, number, string][]).map(([name, contact, seats, inv], i) => ({
    slug: `ali-zahra-${String(i + 1).padStart(2, "0")}`, name, contact, seats,
    events: ["mayon", "mehndi", "nikah", "baraat", "walima"].filter((_, k) => inv[k] === "Y"),
  })),
};
