/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/musa-kareem";
const M = "/music/happy-birthday-school.mp3";

export const musaKareem: WeddingSite = {
  slug: "musa-kareem",
  sample: true,
  theme: "fire",
  kid: { name: "Musa", full: "Musa Kareem", urdu: "موسیٰ کریم", age: 5, hosts: "Mr & Mrs Kareem", son: true,
    welcome: "Calling all little firefighters to Musa's birthday!", note: "Every hero gets a helmet and a badge." },
  // Couple fields are not used by these themes.
  bride: "Musa", groom: "Musa", brideFull: "Musa Kareem", groomFull: "Musa Kareem", urdu: "موسیٰ کریم",
  groomFamily: "Mr & Mrs Kareem", brideFamily: "Mr & Mrs Kareem", city: "Rawalpindi, Pakistan", bismillah: false,
  hero: `${A}/street.webp`,
  music: M,
  rsvpBy: "2027-03-03",
  closing: "Thank you for being one of Musa's heroes.",
  art: {
    station: `${A}/station.webp`,
    street: `${A}/street.webp`,
    inside: `${A}/inside.webp`,
    engine: `${A}/engine.webp`,
    boy: `${A}/boy.webp`,
    dog: `${A}/dog.webp`,
    bell: `${A}/bell.webp`,
    cake: `${A}/cake.webp`,
  },
  events: [
    { id: "party", name: "Fire station party", date: "2027-03-13", time: "16:30", end: "19:30", venue: "Little Heroes Play Station", city: "Rawalpindi",
      dress: "Red and yellow, little helmets welcome", line: "", images: [], music: M },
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
    slug: `musa-kareem-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
