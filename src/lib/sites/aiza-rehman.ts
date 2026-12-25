/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/aiza-rehman";
const M = "/music/inside-out.mp3";

export const aizaRehman: WeddingSite = {
  slug: "aiza-rehman",
  sample: true,
  theme: "islands",
  kid: { name: "Aiza", full: "Aiza Rehman", urdu: "عائزہ رحمان", age: 4, hosts: "Mr & Mrs Rehman", son: false,
    welcome: "Float up to the cloud islands with Aiza!", note: "A little balloon show starts at 5 pm." },
  bride: "Aiza", groom: "Aiza", brideFull: "Aiza Rehman", groomFull: "Aiza Rehman", urdu: "عائزہ رحمان",
  groomFamily: "Mr & Mrs Rehman", brideFamily: "Mr & Mrs Rehman", city: "Karachi, Pakistan", bismillah: false,
  hero: `${A}/balloon.webp`,
  music: M,
  rsvpBy: "2027-07-28",
  closing: "Thank you for making the day so special.",
  art: {
    balloon: `${A}/balloon.webp`,
    cake: `${A}/cake.webp`,
    castle: `${A}/castle.webp`,
    clouds: `${A}/clouds.webp`,
    island: `${A}/island.webp`,
    islands: `${A}/islands.webp`,
    rainbow: `${A}/rainbow.webp`,
    star: `${A}/star.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-08-07", time: "16:00", end: "19:00", venue: "Cloud Nine Party Hall, Clifton", city: "Karachi",
      dress: "Pastels", line: "", images: [], music: M },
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
    slug: `aiza-rehman-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
