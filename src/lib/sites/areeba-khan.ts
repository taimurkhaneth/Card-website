/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/areeba-khan";
const M = "/music/birthday-joy.mp3";

export const areebaKhan: WeddingSite = {
  slug: "areeba-khan",
  sample: true,
  theme: "unicorn",
  kid: { name: "Areeba", full: "Areeba Khan", urdu: "عریبہ خان", age: 5, hosts: "Mr & Mrs Khan",
    welcome: "Join us for a magical birthday celebration!", note: "Cake cutting at 5:30 pm, and a glitter-tattoo corner for every little unicorn." },
  // Couple fields are not used by the birthday themes.
  bride: "Areeba", groom: "Areeba", brideFull: "Areeba Khan", groomFull: "Areeba Khan", urdu: "عریبہ خان",
  groomFamily: "Mr & Mrs Khan", brideFamily: "Mr & Mrs Khan", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/kingdom.webp`,
  music: M,
  rsvpBy: "2027-06-02",
  closing: "Thank you for adding a little sparkle to Areeba’s day.",
  art: {
    gate: `${A}/gate.webp`,
    gateOpen: `${A}/gate-open.webp`,
    kingdom: `${A}/kingdom.webp`,
    unicorn: `${A}/unicorn.webp`,
    islands: `${A}/islands.webp`,
    star: `${A}/star.webp`,
    girl: `${A}/girl.webp`,
    gift: `${A}/gift.webp`,
    giftOpen: `${A}/gift-open.webp`,
    rainbow: `${A}/rainbow.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-06-12", time: "16:00", end: "19:00", venue: "The Rainbow Garden", city: "Islamabad",
      dress: "Pastel colours, unicorns and a little sparkle welcome!", line: "", images: [], music: M },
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
    slug: `areeba-khan-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
