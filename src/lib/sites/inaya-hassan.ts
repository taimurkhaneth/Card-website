/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/inaya-hassan";
const M = "/music/pooh-garden.mp3";

export const inayaHassan: WeddingSite = {
  slug: "inaya-hassan",
  sample: true,
  theme: "fairy",
  kid: { name: "Inaya", full: "Inaya Hassan", urdu: "عنایہ حسن", age: 6, hosts: "Mr & Mrs Hassan",
    welcome: "Join us for a magical birthday celebration!", note: "Face painting and a wand-making table for every little fairy." },
  // Couple fields are not used by the birthday themes.
  bride: "Inaya", groom: "Inaya", brideFull: "Inaya Hassan", groomFull: "Inaya Hassan", urdu: "عنایہ حسن",
  groomFamily: "Mr & Mrs Hassan", brideFamily: "Mr & Mrs Hassan", city: "Rawalpindi, Pakistan", bismillah: false,
  hero: `${A}/garden.webp`,
  music: M,
  rsvpBy: "2027-04-07",
  closing: "Thank you for sprinkling a little magic on Inaya’s day.",
  art: {
    door: `${A}/door.webp`,
    doorOpen: `${A}/door-open.webp`,
    garden: `${A}/garden.webp`,
    trail: `${A}/trail.webp`,
    dandelion: `${A}/dandelion.webp`,
    dandelionBare: `${A}/dandelion-bare.webp`,
    bud: `${A}/bud.webp`,
    bloom: `${A}/bloom.webp`,
    fly1: `${A}/fly1.webp`,
    fly2: `${A}/fly2.webp`,
    fly3: `${A}/fly3.webp`,
    fairy: `${A}/fairy.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-04-17", time: "17:00", end: "20:00", venue: "The Fairy Blossom Lawn", city: "Rawalpindi",
      dress: "Wings and wands welcome", line: "A fairy garden party", images: [], music: M },
  ],
  families: ([
    ["Ahmed Family", "Mrs Mahnoor Ahmed", 4], ["Shah Family", "Mr Adeel Shah", 3],
    ["Rana Family", "Mrs Eman Rana", 4], ["Iqbal Family", "Mr Saad Iqbal", 5],
    ["Nawaz Family", "Mrs Zara Nawaz", 3], ["Javed Family", "Mr Daniyal Javed", 4],
    ["Farooq Family", "Mrs Alina Farooq", 2], ["Mirza Family", "Mr Arham Mirza", 5],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `inaya-hassan-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
