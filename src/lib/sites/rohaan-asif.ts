/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/rohaan-asif";
const M = "/music/birthday-joy.mp3";

export const rohaanAsif: WeddingSite = {
  slug: "rohaan-asif",
  sample: true,
  theme: "robot",
  kid: { name: "Rohaan", full: "Rohaan Asif", urdu: "روحان آصف", age: 6, hosts: "Mr & Mrs Asif", son: true,
    welcome: "Help Rohaan build his birthday robot!", note: "Every little engineer goes home with a robot kit." },
  bride: "Rohaan", groom: "Rohaan", brideFull: "Rohaan Asif", groomFull: "Rohaan Asif", urdu: "روحان آصف",
  groomFamily: "Mr & Mrs Asif", brideFamily: "Mr & Mrs Asif", city: "Karachi, Pakistan", bismillah: false,
  hero: `${A}/button.webp`,
  music: M,
  rsvpBy: "2027-03-31",
  closing: "Thank you for making the day so special.",
  art: {
    button: `${A}/button.webp`,
    control: `${A}/control.webp`,
    drone: `${A}/drone.webp`,
    floor: `${A}/floor.webp`,
    gears: `${A}/gears.webp`,
    night: `${A}/night.webp`,
    robot: `${A}/robot.webp`,
    toolbox: `${A}/toolbox.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-04-10", time: "16:00", end: "19:00", venue: "Fun Lab Play Zone, DHA", city: "Karachi",
      dress: "Blue, orange and silver", line: "", images: [], music: M },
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
    slug: `rohaan-asif-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
