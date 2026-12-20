/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/maira-ahmed";
const M = "/music/married-life-ball.mp3";

export const mairaAhmed: WeddingSite = {
  slug: "maira-ahmed",
  sample: true,
  theme: "ballerina",
  kid: { name: "Maira", full: "Maira Ahmed", urdu: "مائرہ احمد", age: 6, hosts: "Mr & Mrs Ahmed",
    welcome: "A little dance, a lot of joy, and a birthday to remember!", note: "A short dance show at 6:00 pm, then cake on the stage." },
  // Couple fields are not used by the birthday themes.
  bride: "Maira", groom: "Maira", brideFull: "Maira Ahmed", groomFull: "Maira Ahmed", urdu: "مائرہ احمد",
  groomFamily: "Mr & Mrs Ahmed", brideFamily: "Mr & Mrs Ahmed", city: "Rawalpindi, Pakistan", bismillah: false,
  hero: `${A}/box-open.webp`,
  music: M,
  rsvpBy: "2027-06-23",
  closing: "Thank you for coming to Maira’s little show.",
  art: {
    box: `${A}/box.webp`,
    boxOpen: `${A}/box-open.webp`,
    figurine: `${A}/figurine.webp`,
    slippers: `${A}/slippers.webp`,
    stage: `${A}/stage.webp`,
    stageOpen: `${A}/stage-open.webp`,
    girl: `${A}/girl.webp`,
    roses: `${A}/roses.webp`,
    petals: `${A}/petals.webp`,
    paper: `${A}/paper.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-07-03", time: "17:00", end: "20:00", venue: "The Little Swan Hall", city: "Rawalpindi",
      dress: "Pretty party outfits; ballet-inspired accessories are welcome!", line: "", images: [], music: M },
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
    slug: `maira-ahmed-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
