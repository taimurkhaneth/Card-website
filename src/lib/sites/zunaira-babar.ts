/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/zunaira-babar";
const M = "/music/pooh.mp3";

export const zunairaBabar: WeddingSite = {
  slug: "zunaira-babar",
  sample: true,
  theme: "popup",
  kid: { name: "Zunaira", full: "Zunaira Babar", urdu: "زنیرہ بابر", age: 6, hosts: "Mr & Mrs Babar", son: false,
    welcome: "Turn the page into Zunaira's pop-up city!", note: "There is a paper craft table for little guests." },
  bride: "Zunaira", groom: "Zunaira", brideFull: "Zunaira Babar", groomFull: "Zunaira Babar", urdu: "زنیرہ بابر",
  groomFamily: "Mr & Mrs Babar", brideFamily: "Mr & Mrs Babar", city: "Rawalpindi, Pakistan", bismillah: false,
  hero: `${A}/book.webp`,
  music: M,
  rsvpBy: "2027-06-23",
  closing: "Thank you for making the day so special.",
  art: {
    book: `${A}/book.webp`,
    cake: `${A}/cake.webp`,
    car: `${A}/car.webp`,
    city: `${A}/city.webp`,
    envelope: `${A}/envelope.webp`,
    house: `${A}/house.webp`,
    park: `${A}/park.webp`,
    tree: `${A}/tree.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-07-03", time: "16:00", end: "19:00", venue: "Paper Town Craft Café, Bahria Town", city: "Rawalpindi",
      dress: "Rainbow colours", line: "", images: [], music: M },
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
    slug: `zunaira-babar-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
