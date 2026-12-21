/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/yahya-naveed";
const M = "/music/birthday-joy.mp3";

export const yahyaNaveed: WeddingSite = {
  slug: "yahya-naveed",
  sample: true,
  theme: "camp",
  kid: { name: "Yahya", full: "Yahya Naveed", urdu: "یحییٰ نوید", age: 7, hosts: "Mr & Mrs Naveed", son: true,
    welcome: "Pack your torch, we're going camping!", note: "Marshmallows by the campfire at sunset." },
  // Couple fields are not used by these themes.
  bride: "Yahya", groom: "Yahya", brideFull: "Yahya Naveed", groomFull: "Yahya Naveed", urdu: "یحییٰ نوید",
  groomFamily: "Mr & Mrs Naveed", brideFamily: "Mr & Mrs Naveed", city: "Murree, Pakistan", bismillah: false,
  hero: `${A}/trail.webp`,
  music: M,
  rsvpBy: "2027-10-13",
  closing: "Thank you for camping out with Yahya.",
  art: {
    closed: `${A}/closed.webp`,
    lake: `${A}/lake.webp`,
    trail: `${A}/trail.webp`,
    night: `${A}/night.webp`,
    tent: `${A}/tent.webp`,
    scout: `${A}/scout.webp`,
    fire: `${A}/fire.webp`,
    owl: `${A}/owl.webp`,
    cake: `${A}/cake.webp`,
  },
  events: [
    { id: "party", name: "Camp-out birthday", date: "2027-10-23", time: "16:00", end: "20:00", venue: "Pine Grove Picnic Point", city: "Murree",
      dress: "Comfy outdoor clothes and a warm jacket", line: "", images: [], music: M },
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
    slug: `yahya-naveed-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
