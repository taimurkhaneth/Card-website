/* Sample Aqiqah Dawatnama. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/maryam-adil";
const M = "/music/married-life.mp3";

export const maryamAdil: WeddingSite = {
  slug: "maryam-adil",
  sample: true,
  theme: "quilt",
  kid: { name: "Maryam", full: "Maryam Adil", urdu: "مریم عادل", age: 0, hosts: "Adil and Saba Adil", son: false,
    welcome: "Our daughter has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Maryam is the name of the mother of Prophet Isa (AS), loved for her purity and devotion." },
  bride: "Maryam", groom: "Maryam", brideFull: "Maryam Adil", groomFull: "Maryam Adil", urdu: "مریم عادل",
  groomFamily: "Adil and Saba Adil", brideFamily: "Adil and Saba Adil", city: "Lahore, Pakistan", bismillah: true,
  hero: `${A}/bundle.webp`,
  music: M,
  rsvpBy: "2027-02-04",
  closing: "Please keep Maryam in your duas.",
  art: {
    bundle: `${A}/bundle.webp`,
    crib: `${A}/crib.webp`,
    heart: `${A}/heart.webp`,
    lamb: `${A}/lamb.webp`,
    moon: `${A}/moon.webp`,
    needle: `${A}/needle.webp`,
    night: `${A}/night.webp`,
    quilt: `${A}/quilt.webp`,
  },
  events: [
    { id: "party", name: "Aqiqah", date: "2027-02-14", time: "13:00", end: "16:00", venue: "Adil House, Garden Town", city: "Lahore",
      dress: "Pastels", line: "", images: [], music: M },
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
    slug: `maryam-adil-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
