/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ayaan-qasim";
const M = "/music/kids-play.mp3";

export const ayaanQasim: WeddingSite = {
  slug: "ayaan-qasim",
  sample: true,
  theme: "farm",
  kid: { name: "Ayaan", full: "Ayaan Qasim", urdu: "ایان قاسم", age: 2, hosts: "Mr & Mrs Qasim", son: true,
    welcome: "Come and meet the farm animals with Ayaan!", note: "Pony rides and a petting corner for little guests." },
  bride: "Ayaan", groom: "Ayaan", brideFull: "Ayaan Qasim", groomFull: "Ayaan Qasim", urdu: "ایان قاسم",
  groomFamily: "Mr & Mrs Qasim", brideFamily: "Mr & Mrs Qasim", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/barn.webp`,
  music: M,
  rsvpBy: "2027-04-28",
  closing: "Thank you for making the day so special.",
  art: {
    barn: `${A}/barn.webp`,
    cake: `${A}/cake.webp`,
    chicks: `${A}/chicks.webp`,
    cow: `${A}/cow.webp`,
    eggs: `${A}/eggs.webp`,
    farm: `${A}/farm.webp`,
    night: `${A}/night.webp`,
    tractor: `${A}/tractor.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-05-08", time: "16:00", end: "19:00", venue: "Green Acres Farmhouse, Bani Gala", city: "Islamabad",
      dress: "Comfy farm clothes", line: "", images: [], music: M },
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
    slug: `ayaan-qasim-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
