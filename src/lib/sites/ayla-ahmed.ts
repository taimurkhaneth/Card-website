/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/ayla-ahmed";
const M = "/music/married-life-ball.mp3";

export const aylaAhmed: WeddingSite = {
  slug: "ayla-ahmed",
  sample: true,
  theme: "princess",
  kid: { name: "Ayla", full: "Ayla Ahmed", urdu: "آئلہ احمد", age: 5, hosts: "Mr & Mrs Ahmed",
    welcome: "Join us for a magical birthday celebration!", note: "Cake cutting at 5:30 pm, and a royal photo corner all evening." },
  // Couple fields are not used by the birthday themes.
  bride: "Ayla", groom: "Ayla", brideFull: "Ayla Ahmed", groomFull: "Ayla Ahmed", urdu: "آئلہ احمد",
  groomFamily: "Mr & Mrs Ahmed", brideFamily: "Mr & Mrs Ahmed", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/castle.webp`,
  music: M,
  rsvpBy: "2027-02-10",
  closing: "Thank you for being part of Ayla’s story.",
  art: {
    cover: `${A}/cover.webp`,
    open: `${A}/open.webp`,
    castle: `${A}/castle.webp`,
    carriage: `${A}/carriage.webp`,
    doves: `${A}/doves.webp`,
    parchment: `${A}/parchment.webp`,
    princess: `${A}/princess.webp`,
    tower: `${A}/tower.webp`,
    clock: `${A}/clock.webp`,
    slipper: `${A}/slipper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-02-20", time: "16:00", end: "19:00", venue: "The Enchanted Garden", city: "Islamabad",
      dress: "Come as a princess or prince", line: "A royal birthday ball", images: [], music: M },
  ],
  families: ([
    ["Khan Family", "Mrs Sana Khan", 4], ["Malik Family", "Mr Usman Malik", 3],
    ["Raza Family", "Mrs Hira Raza", 5], ["Sheikh Family", "Mr Bilal Sheikh", 4],
    ["Butt Family", "Mrs Ayesha Butt", 3], ["Qureshi Family", "Mr Hamza Qureshi", 4],
    ["Ali Family", "Mrs Maryam Ali", 2], ["Siddiqui Family", "Mr Farhan Siddiqui", 5],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `ayla-ahmed-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
