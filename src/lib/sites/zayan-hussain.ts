/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zayan-hussain";
const M = "/music/happy-birthday-fun.mp3";

export const zayanHussain: WeddingSite = {
  slug: "zayan-hussain",
  sample: true,
  theme: "dino",
  kid: { name: "Zayan", full: "Zayan Hussain", urdu: "زایان حسین", age: 5, hosts: "Mr & Mrs Hussain", son: true,
    welcome: "Roar with us as we celebrate another amazing year!", note: "A fossil dig in the sand pit for every little explorer, then cake at 5:00 pm." },
  // Couple fields are not used by the birthday themes.
  bride: "Zayan", groom: "Zayan", brideFull: "Zayan Hussain", groomFull: "Zayan Hussain", urdu: "زایان حسین",
  groomFamily: "Mr & Mrs Hussain", brideFamily: "Mr & Mrs Hussain", city: "Rawalpindi, Pakistan", bismillah: false,
  hero: `${A}/valley.webp`,
  music: M,
  rsvpBy: "2027-08-25",
  closing: "Thank you for stomping along on Zayan’s big day.",
  art: {
    egg: `${A}/egg.webp`,
    eggOpen: `${A}/egg-open.webp`,
    valley: `${A}/valley.webp`,
    d1: `${A}/d1.webp`,
    d2: `${A}/d2.webp`,
    d3: `${A}/d3.webp`,
    volcano: `${A}/volcano.webp`,
    boy: `${A}/boy.webp`,
    trex: `${A}/trex.webp`,
    sunset: `${A}/sunset.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-09-04", time: "15:30", end: "18:30", venue: "Jurassic Jungle Playland", city: "Rawalpindi",
      dress: "Dino explorers welcome! Wear your favourite dinosaur colours.", line: "", images: [], music: M },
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
    slug: `zayan-hussain-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
