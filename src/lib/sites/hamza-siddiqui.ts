/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hamza-siddiqui";
const M = "/music/kids-play.mp3";

export const hamzaSiddiqui: WeddingSite = {
  slug: "hamza-siddiqui",
  sample: true,
  theme: "pirate",
  kid: { name: "Hamza", full: "Hamza Siddiqui", urdu: "حمزہ صدیقی", age: 7, hosts: "Mr & Mrs Siddiqui", son: true,
    welcome: "Ahoy, mateys! You're invited to a birthday treasure hunt!", note: "A treasure hunt starts at 5:30 pm. Every pirate goes home with a little loot." },
  // Couple fields are not used by the birthday themes.
  bride: "Hamza", groom: "Hamza", brideFull: "Hamza Siddiqui", groomFull: "Hamza Siddiqui", urdu: "حمزہ صدیقی",
  groomFamily: "Mr & Mrs Siddiqui", brideFamily: "Mr & Mrs Siddiqui", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/bay.webp`,
  music: M,
  rsvpBy: "2027-10-27",
  closing: "Thank you for sailing with Hamza.",
  art: {
    rolled: `${A}/rolled.webp`,
    map: `${A}/map.webp`,
    ship: `${A}/ship.webp`,
    bay: `${A}/bay.webp`,
    x: `${A}/x.webp`,
    dug: `${A}/dug.webp`,
    flag: `${A}/flag.webp`,
    boy: `${A}/boy.webp`,
    sunset: `${A}/sunset.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-11-06", time: "17:00", end: "20:00", venue: "Treasure Cove Party Hall", city: "Islamabad",
      dress: "Pirates and mermaids welcome! Come ready for an adventure.", line: "", images: [], music: M },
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
    slug: `hamza-siddiqui-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
