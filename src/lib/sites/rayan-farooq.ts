/* Sample Aqiqah website. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/rayan-farooq";
const M = "/music/pooh-garden.mp3";

export const rayanFarooq: WeddingSite = {
  slug: "rayan-farooq",
  sample: true,
  theme: "felt",
  kid: { name: "Rayan", full: "Rayan Farooq", urdu: "ریان فاروق", age: 0, hosts: "Farooq and Mehwish Farooq", son: true,
    welcome: "Our little boy is here. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Rayan is a gate of Jannah, for those who fast." },
  // Couple fields are not used by these themes.
  bride: "Rayan", groom: "Rayan", brideFull: "Rayan Farooq", groomFull: "Rayan Farooq", urdu: "ریان فاروق",
  groomFamily: "Farooq and Mehwish Farooq", brideFamily: "Farooq and Mehwish Farooq", city: "Islamabad, Pakistan", bismillah: true,
  hero: `${A}/shelf.webp`,
  music: M,
  rsvpBy: "2027-03-14",
  closing: "Please keep Rayan in your duas.",
  art: {
    night: `${A}/night.webp`,
    hill: `${A}/hill.webp`,
    shelf: `${A}/shelf.webp`,
    sheep: `${A}/sheep.webp`,
    sun: `${A}/sun.webp`,
    moon: `${A}/moon.webp`,
    basket: `${A}/basket.webp`,
    clouds: `${A}/clouds.webp`,
  },
  events: [
    { id: "aqiqah", name: "Aqiqah", date: "2027-03-21", time: "12:30", end: "15:30", venue: "The Farooq Residence", city: "Islamabad",
      dress: "Soft pastels", line: "", images: [], music: M },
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
    slug: `rayan-farooq-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["aqiqah"],
  })),
};
