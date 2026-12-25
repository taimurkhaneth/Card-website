/* Sample Aqiqah Dawatnama. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/alaya-nadeem";
const M = "/music/married-life-ball.mp3";

export const alayaNadeem: WeddingSite = {
  slug: "alaya-nadeem",
  sample: true,
  theme: "lace",
  kid: { name: "Alaya", full: "Alaya Nadeem", urdu: "عالیہ ندیم", age: 0, hosts: "Nadeem and Sana Nadeem", son: false,
    welcome: "Our daughter has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Alaya means exalted and noble." },
  bride: "Alaya", groom: "Alaya", brideFull: "Alaya Nadeem", groomFull: "Alaya Nadeem", urdu: "عالیہ ندیم",
  groomFamily: "Nadeem and Sana Nadeem", brideFamily: "Nadeem and Sana Nadeem", city: "Lahore, Pakistan", bismillah: true,
  hero: `${A}/butterfly.webp`,
  music: M,
  rsvpBy: "2027-06-10",
  closing: "Please keep Alaya in your duas.",
  art: {
    butterfly: `${A}/butterfly.webp`,
    doily: `${A}/doily.webp`,
    envelope: `${A}/envelope.webp`,
    journal: `${A}/journal.webp`,
    lace: `${A}/lace.webp`,
    rattle: `${A}/rattle.webp`,
    roses: `${A}/roses.webp`,
    window: `${A}/window.webp`,
  },
  events: [
    { id: "party", name: "Aqiqah", date: "2027-06-20", time: "13:00", end: "16:00", venue: "Nadeem House, Cantt", city: "Lahore",
      dress: "Blush and cream", line: "", images: [], music: M },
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
    slug: `alaya-nadeem-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
