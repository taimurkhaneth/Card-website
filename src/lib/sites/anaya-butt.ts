/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/anaya-butt";
const M = "/music/married-life-ball.mp3";

export const anayaButt: WeddingSite = {
  slug: "anaya-butt",
  sample: true,
  theme: "tea",
  kid: { name: "Anaya", full: "Anaya Butt", urdu: "عنایہ بٹ", age: 5, hosts: "Mr & Mrs Butt", son: false,
    welcome: "Join us for scones, sandwiches and a very fancy cake!", note: "Little guests can decorate their own teacup to take home." },
  // Couple fields are not used by these themes.
  bride: "Anaya", groom: "Anaya", brideFull: "Anaya Butt", groomFull: "Anaya Butt", urdu: "عنایہ بٹ",
  groomFamily: "Mr & Mrs Butt", brideFamily: "Mr & Mrs Butt", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/garden.webp`,
  music: M,
  rsvpBy: "2027-04-07",
  closing: "Thank you for joining Anaya's tea party.",
  art: {
    closed: `${A}/closed.webp`,
    garden: `${A}/garden.webp`,
    table: `${A}/table.webp`,
    sunset: `${A}/sunset.webp`,
    girl: `${A}/girl.webp`,
    bunnies: `${A}/bunnies.webp`,
    cake: `${A}/cake.webp`,
    teacup: `${A}/teacup.webp`,
    gate: `${A}/gate.webp`,
  },
  events: [
    { id: "party", name: "Birthday tea party", date: "2027-04-17", time: "16:00", end: "19:00", venue: "The Rose Garden Café", city: "Lahore",
      dress: "Garden pastels, hats and flower crowns welcome", line: "", images: [], music: M },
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
    slug: `anaya-butt-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
