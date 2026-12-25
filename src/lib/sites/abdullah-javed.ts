/* Sample birthday Dawatnama. The child, family, guests, date and venue are fictional. */
import type { WeddingSite } from "./types";

const A = "/sites/abdullah-javed";
const M = "/music/happy-birthday-school.mp3";

export const abdullahJaved: WeddingSite = {
  slug: "abdullah-javed",
  sample: true,
  theme: "marble",
  kid: { name: "Abdullah", full: "Abdullah Javed", urdu: "عبداللہ جاوید", age: 7, hosts: "Mr & Mrs Javed", son: true,
    welcome: "Ready, set, roll to Abdullah's party!", note: "Build your own marble run at the toy table." },
  bride: "Abdullah", groom: "Abdullah", brideFull: "Abdullah Javed", groomFull: "Abdullah Javed", urdu: "عبداللہ جاوید",
  groomFamily: "Mr & Mrs Javed", brideFamily: "Mr & Mrs Javed", city: "Faisalabad, Pakistan", bismillah: false,
  hero: `${A}/bell.webp`,
  music: M,
  rsvpBy: "2027-08-25",
  closing: "Thank you for making the day so special.",
  art: {
    bell: `${A}/bell.webp`,
    cup: `${A}/cup.webp`,
    lever: `${A}/lever.webp`,
    loop: `${A}/loop.webp`,
    marble: `${A}/marble.webp`,
    night: `${A}/night.webp`,
    playroom: `${A}/playroom.webp`,
    run: `${A}/run.webp`,
  },
  events: [
    { id: "party", name: "Birthday party", date: "2027-09-04", time: "16:00", end: "19:00", venue: "Toy Box Play Area, Kohinoor City", city: "Faisalabad",
      dress: "Red, yellow and blue", line: "", images: [], music: M },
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
    slug: `abdullah-javed-${String(i + 1).padStart(2, "0")}`, name, contact, seats, events: ["party"],
  })),
};
