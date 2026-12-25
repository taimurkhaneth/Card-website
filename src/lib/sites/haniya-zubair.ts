/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/haniya-zubair";
const M = "/music/pooh-garden.mp3";

export const haniyaZubair: WeddingSite = {
  slug: "haniya-zubair",
  sample: true,
  theme: "bunny",
  kid: { name: "Haniya", full: "Haniya Zubair", urdu: "ہانیہ زبیر", age: 3, hosts: "Mr & Mrs Zubair", son: false,
    welcome: "Hop down the burrow with Haniya!", note: "There is a little garden corner for planting seeds." },
  bride: "Haniya", groom: "Haniya", brideFull: "Haniya Zubair", groomFull: "Haniya Zubair", urdu: "ہانیہ زبیر",
  groomFamily: "Mr & Mrs Zubair", brideFamily: "Mr & Mrs Zubair", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/basket.webp`,
  music: M,
  rsvpBy: "2027-02-24",
  closing: "Thank you for making the day so special.",
  art: {
    basket: `${A}/basket.webp`,
    bunny: `${A}/bunny.webp`,
    cake: `${A}/cake.webp`,
    door: `${A}/door.webp`,
    dusk: `${A}/dusk.webp`,
    lamp: `${A}/lamp.webp`,
    map: `${A}/map.webp`,
    party: `${A}/party.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-03-06", time: "16:00", end: "19:00", venue: "The Burrow Play Café, Gulberg", city: "Lahore",
      dress: "Spring colours and bunny ears", line: "", images: [], music: M },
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
    slug: `haniya-zubair-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
