/* Sample Aqiqah website. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zoya-qureshi";
const M = "/music/bismillah.mp3";

export const zoyaQureshi: WeddingSite = {
  slug: "zoya-qureshi",
  sample: true,
  theme: "bulbul",
  kid: { name: "Zoya", full: "Zoya Qureshi", urdu: "زویا قریشی", age: 0, hosts: "Adnan and Hina Qureshi", son: false,
    welcome: "A new little song in our home. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Zoya means full of life and light." },
  // Couple fields are not used by these themes.
  bride: "Zoya", groom: "Zoya", brideFull: "Zoya Qureshi", groomFull: "Zoya Qureshi", urdu: "زویا قریشی",
  groomFamily: "Adnan and Hina Qureshi", brideFamily: "Adnan and Hina Qureshi", city: "Multan, Pakistan", bismillah: true,
  hero: `${A}/paper.webp`,
  music: M,
  rsvpBy: "2027-04-04",
  closing: "Please keep Zoya in your duas.",
  art: {
    closed: `${A}/closed.webp`,
    paper: `${A}/paper.webp`,
    garden: `${A}/garden.webp`,
    border: `${A}/border.webp`,
    nest: `${A}/nest.webp`,
    bulbul: `${A}/bulbul.webp`,
    ribbon: `${A}/ribbon.webp`,
    branch: `${A}/branch.webp`,
  },
  events: [
    { id: "aqiqah", name: "Aqiqah", date: "2027-04-11", time: "13:00", end: "16:00", venue: "Bagh-e-Gul Lawn", city: "Multan",
      dress: "Garden colours", line: "", images: [], music: M },
  ],
  families: ([
    ["Ahmed Family", "Mrs Sana Ahmed", 4],
    ["Khan Family", "Mr Bilal Khan", 3],
    ["Raza Family", "Mrs Hira Raza", 4],
    ["Malik Family", "Mr Usman Malik", 3],
    ["Hussain Family", "Mrs Noor Hussain", 4],
    ["Siddiqui Family", "Mr Farhan Siddiqui", 3],
    ["Ali Family", "Mrs Maryam Ali", 4],
    ["Sheikh Family", "Mr Hamza Sheikh", 3],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `zoya-qureshi-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["aqiqah"],
  })),
};
