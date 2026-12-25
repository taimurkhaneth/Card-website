/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/fatima-noman";
const M = "/music/inside-out-lagoon.mp3";

export const fatimaNoman: WeddingSite = {
  slug: "fatima-noman",
  sample: true,
  theme: "ladybug",
  kid: { name: "Fatima", full: "Fatima Noman", urdu: "فاطمہ نعمان", age: 3, hosts: "Mr & Mrs Noman", son: false,
    welcome: "Follow the ladybug to Fatima's garden party!", note: "A flower-crown corner for little guests." },
  bride: "Fatima", groom: "Fatima", brideFull: "Fatima Noman", groomFull: "Fatima Noman", urdu: "فاطمہ نعمان",
  groomFamily: "Mr & Mrs Noman", brideFamily: "Mr & Mrs Noman", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/cake.webp`,
  music: M,
  rsvpBy: "2027-09-22",
  closing: "Thank you for making the day so special.",
  art: {
    cake: `${A}/cake.webp`,
    dew: `${A}/dew.webp`,
    dusk: `${A}/dusk.webp`,
    house: `${A}/house.webp`,
    ladybug: `${A}/ladybug.webp`,
    path: `${A}/path.webp`,
    tulip: `${A}/tulip.webp`,
    village: `${A}/village.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-10-02", time: "16:00", end: "19:00", venue: "Little Garden Café, Johar Town", city: "Lahore",
      dress: "Red, pink and green", line: "", images: [], music: M },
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
    slug: `fatima-noman-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
