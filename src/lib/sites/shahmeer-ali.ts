/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/shahmeer-ali";
const M = "/music/happy-birthday-fun.mp3";

export const shahmeerAli: WeddingSite = {
  slug: "shahmeer-ali",
  sample: true,
  theme: "planet",
  kid: { name: "Shahmeer", full: "Shahmeer Ali", urdu: "شاہ میر علی", age: 5, hosts: "Mr & Mrs Ali", son: true,
    welcome: "Our little world is celebrating Shahmeer!", note: "Bring your bicycle helmets for the bike track." },
  bride: "Shahmeer", groom: "Shahmeer", brideFull: "Shahmeer Ali", groomFull: "Shahmeer Ali", urdu: "شاہ میر علی",
  groomFamily: "Mr & Mrs Ali", brideFamily: "Mr & Mrs Ali", city: "Lahore, Pakistan", bismillah: false,
  hero: `${A}/bike.webp`,
  music: M,
  rsvpBy: "2027-06-02",
  closing: "Thank you for making the day so special.",
  art: {
    bike: `${A}/bike.webp`,
    cake: `${A}/cake.webp`,
    garden: `${A}/garden.webp`,
    gift: `${A}/gift.webp`,
    house: `${A}/house.webp`,
    night: `${A}/night.webp`,
    planet: `${A}/planet.webp`,
    sun: `${A}/sun.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-06-12", time: "16:00", end: "19:00", venue: "Little Planet Party House, DHA Phase 6", city: "Lahore",
      dress: "Bright and comfy", line: "", images: [], music: M },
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
    slug: `shahmeer-ali-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
