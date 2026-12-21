/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hoorain-tariq";
const M = "/music/kids-play.mp3";

export const hoorainTariq: WeddingSite = {
  slug: "hoorain-tariq",
  sample: true,
  theme: "painter",
  kid: { name: "Hoorain", full: "Hoorain Tariq", urdu: "حورین طارق", age: 6, hosts: "Mr & Mrs Tariq", son: false,
    welcome: "Come and paint the day bright with Hoorain!", note: "Every little artist takes home their own canvas." },
  // Couple fields are not used by these themes.
  bride: "Hoorain", groom: "Hoorain", brideFull: "Hoorain Tariq", groomFull: "Hoorain Tariq", urdu: "حورین طارق",
  groomFamily: "Mr & Mrs Tariq", brideFamily: "Mr & Mrs Tariq", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/paper.webp`,
  music: M,
  rsvpBy: "2027-04-28",
  closing: "Thank you for colouring Hoorain's day.",
  art: {
    studio: `${A}/studio.webp`,
    paper: `${A}/paper.webp`,
    park: `${A}/park.webp`,
    girl: `${A}/girl.webp`,
    palette: `${A}/palette.webp`,
    splash: `${A}/splash.webp`,
    crayons: `${A}/crayons.webp`,
    cake: `${A}/cake.webp`,
  },
  events: [
    { id: "party", name: "Paint party", date: "2027-05-08", time: "15:30", end: "18:30", venue: "Little Easels Art Studio", city: "Islamabad",
      dress: "Clothes that love paint! Smocks are provided", line: "", images: [], music: M },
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
    slug: `hoorain-tariq-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
