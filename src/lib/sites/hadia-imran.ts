/* Sample Aqiqah website. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/hadia-imran";
const M = "/music/married-life.mp3";

export const hadiaImran: WeddingSite = {
  slug: "hadia-imran",
  sample: true,
  theme: "origami",
  kid: { name: "Hadia", full: "Hadia Imran", urdu: "ہادیہ عمران", age: 0, hosts: "Imran and Sadaf Imran", son: false,
    welcome: "Our daughter has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Hadia means one who guides others to the right path." },
  // Couple fields are not used by these themes.
  bride: "Hadia", groom: "Hadia", brideFull: "Hadia Imran", groomFull: "Hadia Imran", urdu: "ہادیہ عمران",
  groomFamily: "Imran and Sadaf Imran", brideFamily: "Imran and Sadaf Imran", city: "Lahore, Pakistan", bismillah: true,
  hero: `${A}/sky.webp`,
  music: M,
  rsvpBy: "2027-02-07",
  closing: "Please keep Hadia in your duas.",
  art: {
    closed: `${A}/closed.webp`,
    sky: `${A}/sky.webp`,
    village: `${A}/village.webp`,
    pond: `${A}/pond.webp`,
    boat: `${A}/boat.webp`,
    cranes: `${A}/cranes.webp`,
    moon: `${A}/moon.webp`,
    cradle: `${A}/cradle.webp`,
    flowers: `${A}/flowers.webp`,
  },
  events: [
    { id: "aqiqah", name: "Aqiqah", date: "2027-02-14", time: "13:00", end: "16:00", venue: "The Imran Residence", city: "Lahore",
      dress: "Simple and comfortable, soft colours welcome", line: "", images: [], music: M },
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
    slug: `hadia-imran-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["aqiqah"],
  })),
};
