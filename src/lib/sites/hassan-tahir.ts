/* Sample Aqiqah Dawatnama. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hassan-tahir";
const M = "/music/pooh.mp3";

export const hassanTahir: WeddingSite = {
  slug: "hassan-tahir",
  sample: true,
  theme: "puzzle",
  kid: { name: "Hassan", full: "Hassan Tahir", urdu: "حسن طاہر", age: 0, hosts: "Tahir and Mehwish Tahir", son: true,
    welcome: "Our son has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Hassan means good and handsome." },
  bride: "Hassan", groom: "Hassan", brideFull: "Hassan Tahir", groomFull: "Hassan Tahir", urdu: "حسن طاہر",
  groomFamily: "Tahir and Mehwish Tahir", brideFamily: "Tahir and Mehwish Tahir", city: "Karachi, Pakistan", bismillah: true,
  hero: `${A}/cradle.webp`,
  music: M,
  rsvpBy: "2027-05-13",
  closing: "Please keep Hassan in your duas.",
  art: {
    cradle: `${A}/cradle.webp`,
    duck: `${A}/duck.webp`,
    heart: `${A}/heart.webp`,
    night: `${A}/night.webp`,
    piece: `${A}/piece.webp`,
    puzzle: `${A}/puzzle.webp`,
    rainbow: `${A}/rainbow.webp`,
    shelf: `${A}/shelf.webp`,
  },
  events: [
    { id: "party", name: "Aqiqah", date: "2027-05-23", time: "13:00", end: "16:00", venue: "Tahir House, Gulshan-e-Iqbal", city: "Karachi",
      dress: "Soft colours", line: "", images: [], music: M },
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
    slug: `hassan-tahir-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
