/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zayd-anwar";
const M = "/music/inside-out-lagoon.mp3";

export const zaydAnwar: WeddingSite = {
  slug: "zayd-anwar",
  sample: true,
  theme: "sea",
  kid: { name: "Zayd", full: "Zayd Anwar", urdu: "زید انور", age: 6, hosts: "Mr & Mrs Anwar", son: true,
    welcome: "Dive in for a birthday under the sea!", note: "There is a bubble show at 6 pm." },
  // Couple fields are not used by these themes.
  bride: "Zayd", groom: "Zayd", brideFull: "Zayd Anwar", groomFull: "Zayd Anwar", urdu: "زید انور",
  groomFamily: "Mr & Mrs Anwar", brideFamily: "Mr & Mrs Anwar", city: "Karachi, Pakistan", bismillah: false,
  hero: `${A}/shallow.webp`,
  music: M,
  rsvpBy: "2027-06-09",
  closing: "Thank you for diving in with Zayd.",
  art: {
    closed: `${A}/closed.webp`,
    shallow: `${A}/shallow.webp`,
    reef: `${A}/reef.webp`,
    deep: `${A}/deep.webp`,
    sub: `${A}/sub.webp`,
    fish: `${A}/fish.webp`,
    octopus: `${A}/octopus.webp`,
    chest: `${A}/chest.webp`,
    bubbles: `${A}/bubbles.webp`,
  },
  events: [
    { id: "party", name: "Deep sea party", date: "2027-06-19", time: "17:00", end: "20:00", venue: "Ocean Splash Play Zone", city: "Karachi",
      dress: "Ocean blues, flippers optional", line: "", images: [], music: M },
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
    slug: `zayd-anwar-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
