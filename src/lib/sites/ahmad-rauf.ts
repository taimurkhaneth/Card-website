/* Sample Aqiqah Dawatnama. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ahmad-rauf";
const M = "/music/maula-mere-maula.mp3";

export const ahmadRauf: WeddingSite = {
  slug: "ahmad-rauf",
  sample: true,
  theme: "hoop",
  kid: { name: "Ahmad", full: "Ahmad Rauf", urdu: "احمد رؤف", age: 0, hosts: "Rauf and Nida Rauf", son: true,
    welcome: "Our son has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Ahmad means the most praised, one of the names of the Prophet Muhammad (PBUH)." },
  bride: "Ahmad", groom: "Ahmad", brideFull: "Ahmad Rauf", groomFull: "Ahmad Rauf", urdu: "احمد رؤف",
  groomFamily: "Rauf and Nida Rauf", brideFamily: "Rauf and Nida Rauf", city: "Islamabad, Pakistan", bismillah: true,
  hero: `${A}/floss.webp`,
  music: M,
  rsvpBy: "2027-03-11",
  closing: "Please keep Ahmad in your duas.",
  art: {
    floss: `${A}/floss.webp`,
    garden: `${A}/garden.webp`,
    hoop: `${A}/hoop.webp`,
    moon: `${A}/moon.webp`,
    needle: `${A}/needle.webp`,
    pram: `${A}/pram.webp`,
    ring: `${A}/ring.webp`,
    table: `${A}/table.webp`,
  },
  events: [
    { id: "party", name: "Aqiqah", date: "2027-03-21", time: "13:00", end: "16:00", venue: "Rauf House, F-10", city: "Islamabad",
      dress: "White and soft blue", line: "", images: [], music: M },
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
    slug: `ahmad-rauf-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
