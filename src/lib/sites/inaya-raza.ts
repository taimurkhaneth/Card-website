/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/inaya-raza";
const M = "/music/happy-birthday-school.mp3";

export const inayaRaza: WeddingSite = {
  slug: "inaya-raza",
  sample: true,
  theme: "safari",
  kid: { name: "Inaya", full: "Inaya Raza", urdu: "عنایہ رضا", age: 6, hosts: "Mr & Mrs Raza",
    welcome: "Join our little explorer for a wild birthday celebration!", note: "An animal-spotting trail in the garden, then cake at 5:30 pm." },
  // Couple fields are not used by the birthday themes.
  bride: "Inaya", groom: "Inaya", brideFull: "Inaya Raza", groomFull: "Inaya Raza", urdu: "عنایہ رضا",
  groomFamily: "Mr & Mrs Raza", brideFamily: "Mr & Mrs Raza", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/savanna.webp`,
  music: M,
  rsvpBy: "2027-09-22",
  closing: "Thank you for joining Inaya’s wild adventure.",
  art: {
    gate: `${A}/gate.webp`,
    gateOpen: `${A}/gate-open.webp`,
    savanna: `${A}/savanna.webp`,
    jeep: `${A}/jeep.webp`,
    a1: `${A}/a1.webp`,
    a2: `${A}/a2.webp`,
    a3: `${A}/a3.webp`,
    a4: `${A}/a4.webp`,
    binoculars: `${A}/binoculars.webp`,
    boy: `${A}/boy.webp`,
    pass: `${A}/pass.webp`,
    sunset: `${A}/sunset.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-10-02", time: "16:00", end: "19:00", venue: "The Little Explorer Garden", city: "Islamabad",
      dress: "Explorer hats and safari-inspired outfits welcome!", line: "", images: [], music: M },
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
    slug: `inaya-raza-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
