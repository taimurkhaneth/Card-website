/* Sample Aqiqah Dawatnama. The baby, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/umar-saeed";
const M = "/music/bismillah.mp3";

export const umarSaeed: WeddingSite = {
  slug: "umar-saeed",
  sample: true,
  theme: "valley",
  kid: { name: "Umar", full: "Umar Saeed", urdu: "عمر سعید", age: 0, hosts: "Saeed and Amna Saeed", son: true,
    welcome: "Our son has arrived. Alhamdulillah!", note: "Lunch will be served after the dua.", aqiqah: true, meaning: "Umar means long-lived and full of life." },
  bride: "Umar", groom: "Umar", brideFull: "Umar Saeed", groomFull: "Umar Saeed", urdu: "عمر سعید",
  groomFamily: "Saeed and Amna Saeed", brideFamily: "Saeed and Amna Saeed", city: "Abbottabad, Pakistan", bismillah: true,
  hero: `${A}/cradle.webp`,
  music: M,
  rsvpBy: "2027-04-15",
  closing: "Please keep Umar in your duas.",
  art: {
    cradle: `${A}/cradle.webp`,
    heart: `${A}/heart.webp`,
    house: `${A}/house.webp`,
    moon: `${A}/moon.webp`,
    night: `${A}/night.webp`,
    nursery: `${A}/nursery.webp`,
    stork: `${A}/stork.webp`,
    valley: `${A}/valley.webp`,
  },
  events: [
    { id: "party", name: "Aqiqah", date: "2027-04-25", time: "13:00", end: "16:00", venue: "Saeed House, Mandian", city: "Abbottabad",
      dress: "Soft colours", line: "", images: [], music: M },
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
    slug: `umar-saeed-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
