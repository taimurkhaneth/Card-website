/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/mehreen-malik";
const M = "/music/inside-out-lagoon.mp3";

export const mehreenMalik: WeddingSite = {
  slug: "mehreen-malik",
  sample: true,
  theme: "mermaid",
  kid: { name: "Mehreen", full: "Mehreen Malik", urdu: "مہرین ملک", age: 7, hosts: "Mr & Mrs Malik",
    welcome: "Join us for a magical birthday celebration!", note: "Cake cutting at 5:00 pm, then a bubble show. A spare set of clothes may come in handy." },
  // Couple fields are not used by the birthday themes.
  bride: "Mehreen", groom: "Mehreen", brideFull: "Mehreen Malik", groomFull: "Mehreen Malik", urdu: "مہرین ملک",
  groomFamily: "Mr & Mrs Malik", brideFamily: "Mr & Mrs Malik", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/shell-open.webp`,
  music: M,
  rsvpBy: "2027-05-12",
  closing: "Thank you for making a splash on Mehreen’s day.",
  art: {
    shell: `${A}/shell.webp`,
    shellOpen: `${A}/shell-open.webp`,
    dive: `${A}/dive.webp`,
    reef: `${A}/reef.webp`,
    chest: `${A}/chest.webp`,
    chestOpen: `${A}/chest-open.webp`,
    fish: `${A}/fish.webp`,
    seahorse: `${A}/seahorse.webp`,
    turtle: `${A}/turtle.webp`,
    bottle: `${A}/bottle.webp`,
    mermaid: `${A}/mermaid.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-05-22", time: "15:30", end: "18:30", venue: "The Blue Pearl Hall", city: "Islamabad",
      dress: "Come as a mermaid or pirate", line: "An under-the-sea party", images: [], music: M },
  ],
  families: ([
    ["Hussain Family", "Mrs Areeba Hussain", 4], ["Khalid Family", "Mr Zain Khalid", 3],
    ["Akhtar Family", "Mrs Iman Akhtar", 5], ["Baig Family", "Mr Rayyan Baig", 4],
    ["Chaudhry Family", "Mrs Noor Chaudhry", 3], ["Yousaf Family", "Mr Ibrahim Yousaf", 4],
    ["Mir Family", "Mrs Hania Mir", 2], ["Saeed Family", "Mr Ayan Saeed", 5],
  ] as [string, string, number][]).map(([name, contact, seats], i) => ({
    slug: `mehreen-malik-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
