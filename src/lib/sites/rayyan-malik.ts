/* Sample birthday website. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/rayyan-malik";
const M = "/music/inside-out-lagoon.mp3";

export const rayyanMalik: WeddingSite = {
  slug: "rayyan-malik",
  sample: true,
  theme: "space",
  kid: { name: "Rayyan", full: "Rayyan Malik", urdu: "ریان ملک", age: 7, hosts: "Mr & Mrs Malik", son: true,
    welcome: "Get ready for an out-of-this-world birthday adventure!", note: "Mission control opens at 4:30 pm. Cake launch at 6:00 pm." },
  // Couple fields are not used by the birthday themes.
  bride: "Rayyan", groom: "Rayyan", brideFull: "Rayyan Malik", groomFull: "Rayyan Malik", urdu: "ریان ملک",
  groomFamily: "Mr & Mrs Malik", brideFamily: "Mr & Mrs Malik", city: "Islamabad, Pakistan", bismillah: false,
  hero: `${A}/space.webp`,
  music: M,
  rsvpBy: "2027-07-28",
  closing: "Thank you for joining Rayyan’s mission.",
  art: {
    pad: `${A}/pad.webp`,
    rocket: `${A}/rocket.webp`,
    space: `${A}/space.webp`,
    p1: `${A}/p1.webp`,
    p2: `${A}/p2.webp`,
    p3: `${A}/p3.webp`,
    p4: `${A}/p4.webp`,
    moon: `${A}/moon.webp`,
    boy: `${A}/boy.webp`,
    button: `${A}/button.webp`,
    end: `${A}/end.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-08-07", time: "16:30", end: "19:30", venue: "The Galaxy Event Lounge", city: "Islamabad",
      dress: "Come as an astronaut, alien or space explorer!", line: "", images: [], music: M },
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
    slug: `rayyan-malik-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
